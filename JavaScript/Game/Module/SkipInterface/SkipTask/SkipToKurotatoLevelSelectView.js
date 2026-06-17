"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.SkipToKurotatoLevelSelectView = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    KurotatoLevelSelectView_1 = require("../../Kurotato/View/KurotatoLevelSelect/KurotatoLevelSelectView"),
    SkipTask_1 = require("./SkipTask");
class SkipToKurotatoLevelSelectView extends SkipTask_1.SkipTask { OnRun(e) { this.Finish(); var r =
                ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController?.GetActivityData(),
                o = ConfigManager_1.ConfigManager.KurotatoConfig?.GetLevelConfig(e);
            r && o && r.IsStageEntranceUnLock(o.LevelGroup) ? ((r = new KurotatoLevelSelectView_1
                        .KurotatoLevelSelectViewData)
                    .LevelId = e, UiManager_1.UiManager.OpenView("KurotatoLevelSelectView", r)) : ControllerHolder_1
                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("KurotatoLevelLockedTip") } } exports
    .SkipToKurotatoLevelSelectView = SkipToKurotatoLevelSelectView;
//# sourceMappingURL=SkipToKurotatoLevelSelectView.js.map
