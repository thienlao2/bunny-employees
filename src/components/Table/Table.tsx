import styles from './index.module.scss';
import TableHeader, {baseCols} from 'components/TableHeader/TableHeader';
import { useReactContext } from 'provider/ReactContext';
import { format, parseISO } from 'date-fns';
import {Master, MasteryCategoryReport, Technique} from 'types/index';
import CommentIcon from '../../assets/comment.svg';
import CommentRed from '../../assets/commentRed.svg';
import Check from '../../assets/check.svg';
import Close from '../../assets/close.svg';
import Empty from '../../assets/empty.svg';
import { getBorderColor } from '../../helpers/containerColors';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import { useElementWidth } from '../../helpers/useResizeObserver';
import clsx from 'clsx';
import {Popup} from "components/popups/addComment/addComment";
import {Period} from "components/DateRange/DateRange";
import {useWindowSize} from "../../helpers/windowSize";

const SuppliersTable = () => {
    const { employees, selectedOption, columnNames, postStudyComment, setRefreshTrigger, setRange, deleteStudyComment, setTrainingTechniques, deleteTrainingTechnique, range, link } = useReactContext();
    const [isPopupOpen, setPopupOpen] = useState(false);
    const [currentMasterId, setCurrentMasterId] = useState<string | null>(null);
    const [selectedMaster, setSelectedMaster] = useState<Master | null>(null);
    const [selectedTechnique, setSelectedTechnique] = useState<Technique | null>(null);
    const [popupType, setPopupType] = useState<'comment' | 'period'>('comment');
    const windowSize = useWindowSize();

    const [columnWidths, setColumnWidths] = useState<{ techniqueName: string; width: number }[]>([]);
    const columnRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const measureWidths = () => {
            const widthsWithNames = columnRefs.current.map((ref, index) => ({
                techniqueName: columnNames[index]?.techniqueName || `col-${index}`,
                width: ref?.offsetWidth ?? 0
            }));
            setColumnWidths(widthsWithNames);
        };

        const observer = new ResizeObserver(measureWidths);
        columnRefs.current.forEach(ref => ref && observer.observe(ref));

        measureWidths();
        return () => {
            columnRefs.current.forEach(ref => ref && observer.unobserve(ref));
            observer.disconnect();
        };
    }, [columnNames, windowSize]);

    const columnWidthMap = useMemo(() => {
        const map = new Map<string, number>();
        columnWidths.forEach(({ techniqueName, width }) => {
            map.set(techniqueName, width);
        });
        return map;
    }, [columnWidths]);

    const [formData, setFormData] = useState<{ comment: string }>({ comment: '' });
    const techRef = useRef<HTMLDivElement>(null);
    const width = useElementWidth(techRef);

    const handleCommentSubmit = async () => {
        if (selectedMaster?.id && formData.comment.trim()) {
            await postStudyComment(selectedMaster.id, formData.comment.trim());
            setPopupOpen(false);
            setRefreshTrigger((prev: number) => prev + 1);
        }
    };

    const handleDateSubmit = async () => {
        if (!selectedMaster?.id || !selectedTechnique?.techniqueId || !range?.startDate || !range?.endDate) return;

        const payload = {
            employeeId: selectedMaster.id,
            techniqueIds: [selectedTechnique.techniqueId],
            startDate: range.startDate,
            finishDate: range.endDate,
        };

        try {
setTrainingTechniques(payload);

            setPopupOpen(false);
            setTimeout(() => {
                setRefreshTrigger((prev: number) => prev + 1);
            }, 300);
        } catch (error) {
            console.error('Помилка при збереженні періоду:', error);
        }
    };

    const handlePopupSubmit = async (): Promise<void> => {
        if (popupType === 'comment') {
            await handleCommentSubmit();
        } else if (popupType === 'period') {
            await handleDateSubmit();
        } else {
            return Promise.resolve();
        }
    };

    const handleCommentCancel = () => {
        if (selectedMaster?.id) {
            deleteStudyComment(selectedMaster.id);
            setPopupOpen(false);
            setTimeout(() => {
                setRefreshTrigger((prev: number) => prev + 1);
            }, 300);
        }
    };

    const handlePeriodCancel = () => {
        if (selectedTechnique?.techniqueTrainingId) {
            deleteTrainingTechnique(selectedTechnique.techniqueTrainingId);

            setPopupOpen(false);
            setTimeout(() => {
                setRefreshTrigger((prev: number) => prev + 1);
            }, 300);
        }
    };

    const handlePopupCancel = async (): Promise<void> => {
        console.log('Cancel triggered. Type:', popupType, selectedTechnique);
        if (popupType === 'comment') {
            await handleCommentCancel();
        } else if (popupType === 'period') {
            await handlePeriodCancel();
        } else {
            return Promise.resolve();
        }
    };

    const isCancelDisabled =
        popupType === 'period' && !selectedTechnique?.techniqueTrainingId;

    const popupTitle =
        popupType === 'comment'
            ? selectedMaster?.studyComment?.trim()
                ? 'Редагувати коментар'
                : 'Додати коментар'
            : 'Додати період здачі';

    const isNarrow = width !== null && width < 1200;

    if (!employees) {
        return <div>Завантаження...</div>;
    }

    const filteredEmployees: MasteryCategoryReport[] = employees.categories.filter(
        (emp) => emp.masters?.length !== 0
    );

    return (
        <div className={styles.scrollCont}>
            <div className={styles.tableWrapper}>
                <div className={styles.stickyWrapper}>
                    {filteredEmployees.length > 0 ? (
                        <>
                            <Popup
                                isOpen={isPopupOpen}
                                onClose={() => setPopupOpen(false)}
                                onCancel={handlePopupCancel}
                                onSubmit={handlePopupSubmit}
                                formData={formData}
                                isCancelDisabled={isCancelDisabled}
                                isFormValid={popupType === 'comment' ? (formData.comment.trim().length > 0) : true}
                                buttonText={'Зберегти'}
                                header={'Редагувати коментар'}
                            >
                                <div className={styles.popupContent}>
                                    <div className={styles.popupHeader}>
                                        <h3 className={styles.popupTitle}>{popupTitle}</h3>
                                        <img
                                            src={Close}
                                            alt={'close'}
                                            className={styles.closeButton}
                                            onClick={() => setPopupOpen(false)}
                                        />
                                    </div>
                                    <form className={styles.form}>
                                        <div className={styles.masterFormContainer}>
                                            <span className={styles.addText}>Майстер:</span>
                                            <img
                                                src={selectedMaster?.photo || "https://be.cdn.alteg.io/images/no-master-sm.png"}
                                                className={styles.photo} alt="placeholder"/>
                                            <span className={styles.formname}>{selectedMaster?.fullName}</span>
                                        </div>
                                        {popupType === 'comment' ? (
                                            <div className={styles.commentCont}>
                                                <span>Коментар</span>
                                                <textarea
                                                    className={styles.textarea}
                                                    placeholder="Введіть коментар..."
                                                    value={formData.comment}
                                                    onChange={(e) => setFormData({comment: e.target.value})}
                                                />
                                            </div>
                                        ) : (
                                            <div className={styles.timeCont}>
                                                <div className={styles.masterFormContainer}>
                                                    <span className={styles.addText}>Техніка:</span>
                                                    <span
                                                        className={styles.formname}>{selectedTechnique?.techniqueName ?? '—'}</span>
                                                </div>
                                                <div className={styles.dateRangeCont}>
                                                    <span className={styles.addText}>Період:</span>
                                                    <Period/>
                                                </div>
                                            </div>
                                        )}
                                    </form>
                                </div>
                            </Popup>

                            <div className={styles.headerContainer}>
                                {baseCols.map((column, i) => {
                                    return (
                                        <div
                                            key={i}
                                            className={`${styles.columnCont} ${styles.positionBase}`}
                                        >
                                            <span className={styles.columnText}>{column.name}</span>
                                        </div>
                                    )
                                })}
                                {columnNames.map((column, i) => {
                                    return (
                                        <div
                                            key={i}
                                            className={`${styles.columnCont} ${styles.positionTech}`}
                                            ref={(el) => (columnRefs.current[i] = el)}
                                        >
<span   className={clsx(
    styles.columnText,
     styles.datePadding
)}>
  {column.techniqueName === 'Дата здачі'
      ? column.techniqueName
      : (() => {
          const words = column.techniqueName.trim().split(' ');
          if (words.length >= 2) {
              return (
                  <>
                      {words[0]}<br/>
                      {words.slice(1).join(' ')}
                  </>
              );
          }
          return column.techniqueName;
      })()}
</span>

                                        </div>
                                    )
                                })}
                            </div>
                            <div className={styles.table} ref={techRef}>
                                {filteredEmployees.map((employee, index) => (
                                    <div className={styles.employeeCont} key={index}>
                                        <div
                                            className={styles.category}
                                            style={{['--border-color' as any]: getBorderColor(employee.name)}}
                                        >
                                            <span>{employee.name}</span>
                                            <div>
                                                (
                                                {new Intl.NumberFormat('uk-UA', {
                                                    maximumFractionDigits: 3,
                                                }).format(employee.percent)}
                                                %)
                                            </div>
                                        </div>
                                        <div className={styles.personsContainer}>
                                            <div className={styles.person}>
                                                {employee.masters.map((master, index) => (
                                                    <div
                                                        key={`${master.id}-${master.studyComment}`}
                                                        className={styles.wrapper}>
                                                        <div className={styles.masterCont}>
                                                            <span className={styles.number}>{master.number}</span>
                                                            <div className={styles.master}>
                                                                <img src={master.photo} className={styles.photo}
                                                                     alt="placeholder"/>
                                                                <span onClick={() =>
                                                                    window.open(`${link}/${master.id}`, '_blank')
                                                                } className={styles.name}>{master.fullName}</span>
                                                                <img
                                                                    src={master.studyComment ? CommentRed : CommentIcon}
                                                                    alt="comment"
                                                                    className={styles.commentIcon}
                                                                    onClick={() => {
                                                                        setPopupType('comment');
                                                                        setSelectedMaster(master);
                                                                        setCurrentMasterId(master.id);
                                                                        setFormData({comment: master.studyComment ?? ''});
                                                                        setPopupOpen(true);
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div
                                                            className={clsx(styles.techniques, {
                                                                [styles.narrow]: isNarrow,
                                                            })}
                                                        >
                                                            <div
                                                                className={styles.techCont}
                                                                style={{width: columnWidthMap.get('Дата здачі') ?? 'auto'}}
                                                            >{master.pedicureExamDate ? master.pedicureExamDate : '-'}</div>

                                                            <div
                                                                className={styles.techCont}
                                                                style={{width: columnWidthMap.get('Тверді матеріали') ?? 'auto'}}
                                                            >
                                                                {master.hardMaterials ? (
                                                                    <img src={Check} alt="material"/>
                                                                ) : (
                                                                    <img
                                                                        src={Empty}
                                                                        alt="material"
                                                                        className={styles.clickableIcon}
                                                                    />
                                                                )}
                                                            </div>


                                                            {columnNames.slice(2, -1).map((column, i) => {
                                                                const technique = master.techniques.find(
                                                                    (t) => t.techniqueId === column.techniqueId
                                                                );

                                                                const hasTechnique = technique?.ownsTechnique;
                                                                const hasPeriod = technique?.startDate && technique?.finishDate;
                                                                const width = columnWidthMap.get(column.techniqueName) ?? 70;
                                                                return (
                                                                    <div
                                                                        key={column.techniqueId}
                                                                        className={styles.techCont}
                                                                        style={{width}}
                                                                    >
                                                                        {hasTechnique ? (
                                                                            <img src={Check} alt="tech"/>
                                                                        ) : hasPeriod ? (
                                                                            <div
                                                                                className={styles.dateLabel}
                                                                                onClick={() => {
                                                                                    if (technique?.startDate && technique?.finishDate) {
                                                                                        setRange({
                                                                                            startDate: technique.startDate,
                                                                                            endDate: technique.finishDate,
                                                                                        });
                                                                                    }
                                                                                    setSelectedTechnique({
                                                                                        techniqueId: column.techniqueId,
                                                                                        techniqueName: column.techniqueName,
                                                                                        ownsTechnique: technique?.ownsTechnique,
                                                                                        techniqueTrainingId: technique?.techniqueTrainingId
                                                                                    });
                                                                                    if (!technique?.startDate || !technique?.finishDate) {
                                                                                        setRange(null);
                                                                                    } else {
                                                                                        setRange({
                                                                                            startDate: technique.startDate,
                                                                                            endDate: technique.finishDate,
                                                                                        });
                                                                                    }
                                                                                    setSelectedMaster(master);
                                                                                    setPopupType('period');
                                                                                    setPopupOpen(true);
                                                                                }}
                                                                            >
  <span className={styles.dateText}>
    {technique?.startDate && technique?.finishDate && (
        <span className={styles.dateText}>
    {format(parseISO(technique.startDate), 'dd.MM')} - {format(parseISO(technique.finishDate), 'dd.MM')}
  </span>
    )}

  </span>
                                                                            </div>

                                                                        ) : (
                                                                            <img
                                                                                src={Empty}
                                                                                alt="tech"
                                                                                className={styles.clickableIcon}
                                                                                onClick={() => {
                                                                                    if (technique) {
                                                                                        setSelectedTechnique({
                                                                                            techniqueId: column.techniqueId,
                                                                                            techniqueName: column.techniqueName,
                                                                                            ownsTechnique: technique?.ownsTechnique,
                                                                                        });
                                                                                    }
                                                                                    setSelectedMaster(master);
                                                                                    setPopupType('period');
                                                                                    setRange(null);
                                                                                    setPopupOpen(true);
                                                                                }}
                                                                            />
                                                                        )}
                                                                    </div>
                                                                );
                                                            })}
                                                            <div
                                                                className={styles.techCont}
                                                                style={{width: columnWidthMap.get('Комплекс 1.5 години') ?? 'auto'}}
                                                            >
                                                                {master.oneAndHalfHour ? (
                                                                    <img src={Check} alt="1.5h"/>
                                                                ) : (
                                                                    <img
                                                                        src={Empty}
                                                                        alt="1.5h"
                                                                        className={styles.clickableIcon}
                                                                    />
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className={styles.emltyCont}>
                            Не знайдено майстрів на локації {selectedOption?.name}
                        </div>
                    )}
                </div>
            </div>
        </div>

    );
};

export default SuppliersTable;
