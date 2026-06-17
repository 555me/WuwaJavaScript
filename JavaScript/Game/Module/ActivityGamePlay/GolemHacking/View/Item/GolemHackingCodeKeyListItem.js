"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingCodeKeyListItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    GolemHackingGameDefine_1 = require("../../GolemHackingGameDefine"),
    defaultColor = UE.Color.FromHex("FFFFFF"),
    successColor = UE.Color.FromHex("0BBE77"),
    allClearColor = UE.Color.FromHex("0A482A"),
    failColor = UE.Color.FromHex("6F0D0D");
class GolemHackingCodeKeyListItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(t) {
        super(), this.Proxy = t, this.Layout = void 0, this.Bqe = () => new GolemHackingCodeKeyItem(this.Proxy)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.Layout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.Bqe)
    }
    Refresh(t, i, s) {
        this.Layout.RefreshByData(t)
    }
    OnMatrixHover(t, i) {
        this.Layout.GetLayoutItemByIndex(t)
            ?.OnMatrixHover(i)
    }
    OnMatrixUnHover() {
        for (const t of this.Layout.GetLayoutItemList()) t.OnMatrixUnHover()
    }
}
exports.GolemHackingCodeKeyListItem = GolemHackingCodeKeyListItem;
class GolemHackingCodeKeyItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(t) {
        super(), this.Proxy = t, this.GridData = void 0, this.$pt = void 0, this.EH1 = void 0, this.Hcp =
    () => {
            this.Proxy.OnHoveredCodeGrid(this.GridData.Code)
        }, this.jcp = () => {
            this.Proxy.OnUnHoveredCodeGrid()
        }, this.mXp = () => {
            this.Proxy.IsCodePressing = !0, this.Proxy.OnHoveredCodeGrid(this.GridData.Code)
        }, this.gXp = () => {
            this.Proxy.IsCodePressing = !1, this.Proxy.OnUnHoveredCodeGrid()
        }, this.fXp = () => {
            this.Proxy.IsCodePressing = !1, this.Proxy.OnUnHoveredCodeGrid()
        }, this.CXp = () => {
            this.Proxy.IsCodePressing && this.Proxy.OnHoveredCodeGrid(this.GridData.Code)
        }, this.pXp = () => {
            this.Proxy.IsCodePressing && this.Proxy.OnUnHoveredCodeGrid()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ]
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.GetItem(0)
            ?.SetUIActive(!1), Info_1.Info.IsMobileInputModel() && !Info_1.Info.IsInGamepad() ? (this.GetButton(
                    2)
                ?.OnPointDownCallBack.Bind(this.mXp), this.GetButton(2)
                ?.OnPointUpCallBack.Bind(this.gXp), this.GetButton(2)
                ?.OnPointCancelCallBack.Bind(this.fXp), this.GetButton(2)
                ?.OnPointEnterCallBack.Bind(this.CXp), this.GetButton(2)
                ?.OnPointExitCallBack.Bind(this.pXp)) : (this.GetButton(2)
                ?.OnPointEnterCallBack.Bind(this.Hcp), this.GetButton(2)
                ?.OnPointExitCallBack.Bind(this.jcp))
    }
    OnBeforeDestroy() {
        this.YN1(), this.$pt?.Clear(), this.$pt = void 0, Info_1.Info.IsMobileInputModel() && !Info_1.Info
            .IsInGamepad() && (this.GetButton(2)
                ?.OnPointDownCallBack.Unbind(), this.GetButton(2)
                ?.OnPointUpCallBack.Unbind(), this.GetButton(2)
                ?.OnPointCancelCallBack.Unbind()), this.GetButton(2)
            ?.OnPointEnterCallBack.Unbind(), this.GetButton(2)
            ?.OnPointExitCallBack.Unbind()
    }
    YN1() {
        this.EH1 && (this.EH1.Valid() && TimerSystem_1.TimerSystem.Remove(this.EH1), this.EH1 = void 0)
    }
    Refresh(t, i, s) {
        this.GridData = t, this.YN1();
        const e = this.Proxy.IsRestart ? "Reset" : "Start";
        this.$pt?.IsPlayingSequence("Reset") && this.$pt.StopSequenceByKey("Reset", !1, !0), this.$pt
            ?.IsPlayingSequence("Start") && this.$pt.StopSequenceByKey("Start", !1, !0), 0 < t.AnimIndex && ((
                    t = (t.AnimIndex - 1) * GolemHackingGameDefine_1.GOLEM_HACKING_START_ANIM_DELAY_PER_DISTANCE
                    ) <= 0 ? this.$pt?.PlayOrReplaySequenceByName(e) : this.EH1 = TimerSystem_1.TimerSystem
                .Delay(() => {
                    this.$pt?.PlayOrReplaySequenceByName(e), this.EH1 = void 0
                }, t)), this.UpdateInfo()
    }
    UpdateInfo() {
        var t = this.GetText(1);
        t.SetText(this.GridData.Code), StringUtils_1.StringUtils.IsBlank(this.GridData.Code) || (0 === this
            .GridData.BarState ? t.SetColor(this.GridData.Correct ? successColor : defaultColor) : 1 ===
            this.GridData.BarState ? t.SetColor(allClearColor) : t.SetColor(failColor))
    }
    OnMatrixHover(t) {
        this.GetItem(0)
            ?.SetUIActive(this.GridData.Code === t)
    }
    OnMatrixUnHover() {
        this.GetItem(0)
            ?.SetUIActive(!1)
    }
}
//# sourceMappingURL=GolemHackingCodeKeyListItem.js.map
