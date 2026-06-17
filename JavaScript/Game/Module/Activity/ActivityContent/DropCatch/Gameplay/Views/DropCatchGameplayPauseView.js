"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayPauseView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    DropCatchStarItemView_1 = require("./DropCatchStarItemView");
class DropCatchGameplayPauseView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.MSr = void 0, this.rQg = void 0, this.h8f = () => {
            (this.MSr?.GetGameplayConfig())
            ?.IsNeedSettle ? this.MSr?.SettleGameplay(0) : this.MSr?.EndGameplay(), this.CloseMe()
        }, this.yJu = () => {
            this.CloseMe()
        }, this.oQg = () => {
            this.MSr?.StartGameplay(this.MSr.GetCurGameplayId()), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.h8f],
            [4, this.yJu],
            [5, this.oQg]
        ]
    }
    OnStart() {
        this.MSr = this.OpenParam, this.MSr.PauseGameplay("PauseView"), this.nQg(), this.sQg(), this.RgC()
    }
    nQg() {
        var t = this.MSr?.GetGameplayViewModel()
            ?.GetScoreLevels();
        if (t) {
            this.rQg = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), () => {
                return new DropCatchPauseScoreItem
            });
            var e = [];
            for (const i of t) e.push({
                Score: i,
                IsFinish: this.MSr.GetCurScore() >= i
            });
            this.rQg.RefreshByData(e)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "获取关卡配置失败")
    }
    sQg() {
        this.GetArtText(0)
            ?.SetText(this.MSr.GetCurScore()
                .toString())
    }
    RgC() {
        var t = this.MSr?.GetGameplayConfig();
        t && this.GetButton(5)
            ?.RootUIComp.SetUIActive(!t.IsSpecial)
    }
    OnBeforeDestroy() {
        this.MSr?.ResumeGameplay("PauseView")
    }
}
exports.DropCatchGameplayPauseView = DropCatchGameplayPauseView;
class DropCatchPauseScoreItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.aQg = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.aQg = new DropCatchStarItemView_1.DropCatchStarItemView, await this.aQg.CreateThenShowByActorAsync(
            this.GetItem(2)
            .GetOwner())
    }
    Refresh(t, e, i) {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), "DropCatch_ScoreLevel", t.Score), this
            .GetSprite(0)
            ?.SetUIActive(t.IsFinish), this.aQg?.Refresh(t.IsFinish)
    }
}
//# sourceMappingURL=DropCatchGameplayPauseView.js.map
