"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.TetrisTipsEndLessStartView = exports.TetrisTipsEndLessEndView = exports.TetrisTipsLoseView = exports
    .TetrisTipsTargetView = exports.TetrisTipsWinView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class TetrisTipsBaseView extends UiViewBase_1.UiViewBase {
    OnFinishShow() {
        this.OnClose()
    }
    OnClose() {
        this.CloseMe()
    }
}
class TetrisTipsWinView extends TetrisTipsBaseView {
    constructor() {
        super(...arguments), this.RUC = void 0
    }
    OnStart() {
        super.OnStart(), this.RUC = this.OpenParam
    }
    OnClose() {
        this.CloseMe(() => {
            this.RUC?.()
        })
    }
}
exports.TetrisTipsWinView = TetrisTipsWinView;
class TetrisTipsTargetView extends TetrisTipsBaseView {
    constructor() {
        super(...arguments), this.pDe = void 0, this.KpC = void 0, this.Xqe = () => {
            return new TetrisTipsTargetGrid
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        super.OnStart(), this.pDe = this.OpenParam, this.KpC = new GenericLayout_1.GenericLayout(this
            .GetHorizontalLayout(0), this.Xqe)
    }
    OnBeforeShow() {
        this.bl()
    }
    bl() {
        var e, i, s = [];
        for ([e, i] of this.pDe) s.push({
            Icon: ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(e)
                .TargetIconPath,
            Num: i,
            Tip: 0 === e ? "Tetristext_09" : "Tetristext_10"
        });
        this.KpC.RefreshByData(s)
    }
}
exports.TetrisTipsTargetView = TetrisTipsTargetView;
class TetrisTipsTargetGrid extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText]
        ]
    }
    Refresh(e, i, s) {
        this.SetSpriteByPath(e.Icon, this.GetSprite(0), !1), this.GetText(1)
            .SetText(e.Num.toString())
    }
}
class TetrisTipsLoseView extends TetrisTipsBaseView {
    OnClose() {
        super.OnClose();
        var e = UiManager_1.UiManager.GetViewByName("TetrisPlayView");
        e && e.OpenLoseConfirm()
    }
}
exports.TetrisTipsLoseView = TetrisTipsLoseView;
class TetrisTipsEndLessEndView extends TetrisTipsBaseView {
    constructor() {
        super(...arguments), this.pDe = void 0, this.JHC = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        super.OnStart(), "number" == typeof this.OpenParam ? this.pDe = this.OpenParam : (this.pDe = this.OpenParam
            .Score, this.JHC = this.OpenParam.IsQuit)
    }
    OnBeforeShow() {
        this.bl()
    }
    OnClose() {
        var e;
        this.JHC ? this.CloseMe(() => {
            UiManager_1.UiManager.CloseView("TetrisPlayView")
        }) : (super.OnClose(), (e = UiManager_1.UiManager.GetViewByName("TetrisPlayView")) && e
        .OpenLoseConfirm())
    }
    bl() {
        this.JHC && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "Text_ChallengeFinish_Text"), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(0), "Tetristext_13", this.pDe.toString()), this.GetItem(2)
            .SetUIActive(this.pDe > ControllerHolder_1.ControllerHolder.TetrisController.GetHighestScore())
    }
}
exports.TetrisTipsEndLessEndView = TetrisTipsEndLessEndView;
const ACHIEVEMENT_ID = 101119;
class TetrisTipsEndLessStartView extends TetrisTipsBaseView {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnBeforeShow() {
        this.bl()
    }
    bl() {
        0 !== ModelManager_1.ModelManager.AchievementModel.GetAchievementData(ACHIEVEMENT_ID)
            ?.GetFinishState() ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "Tetristext_16") : LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(0), "Tetristext_15")
    }
}
exports.TetrisTipsEndLessStartView = TetrisTipsEndLessStartView;
//# sourceMappingURL=TetrisTipsView.js.map
