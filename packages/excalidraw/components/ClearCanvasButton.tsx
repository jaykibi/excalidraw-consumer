import { actionClearCanvas } from "../actions";
import { useSetAtom } from "../editor-jotai";
import { t } from "../i18n";

import { activeConfirmDialogAtom } from "./ActiveConfirmDialog";
import { useExcalidrawActionManager } from "./App";
import { ToolButton } from "./ToolButton";
import { TrashIcon } from "./icons";

import "./ToolIcon.scss";

type ClearCanvasButtonProps = {
  title?: string;
  isMobile?: boolean;
};

export const ClearCanvasButton = (props: ClearCanvasButtonProps) => {
  const setActiveConfirmDialog = useSetAtom(activeConfirmDialogAtom);
  const actionManager = useExcalidrawActionManager();

  if (!actionManager.isActionEnabled(actionClearCanvas)) {
    return null;
  }

  return (
    <ToolButton
      type="button"
      icon={TrashIcon}
      title={props.title || t("buttons.clearReset")}
      aria-label={t("buttons.clearReset")}
      data-testid="toolbar-clear-canvas"
      onClick={() => setActiveConfirmDialog("clearCanvas")}
      className="clear-canvas-button"
    />
  );
};
