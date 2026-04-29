"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleBossHpBar = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiFloatTween_1 = require("../../../../Util/Lgui/LguiFloatTween"),
    curHpType = 3,
    maxHpType = 2,
    curShieldType = 4,
    maxShieldType = 50;
class PinballBattleBossHpBar extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.E0 = 0, this.xdC = void 0, this.bdC = void 0, this.wdC = void 0, this.Iup = 0, this.ocp = void 0, this.kdp = 0, this.qdp = void 0, this.h0p = void 0, this.Gdp = void 0, this.lip = (t, i) => {
            this.l0p()
        }, this.Odp = (t, i) => {
            this.Fdp()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UILayoutBase],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.bdC = this.GetSprite(0), this.Iup = this.bdC?.Width ?? 0, this.wdC = this.GetSprite(1), this.kdp = this.wdC?.Width ?? 0
    }
    OnBeforeDestroy() {
        this.DBi(), this.ocp?.Destroy(), this.qdp?.Destroy()
    }
    ncp(t) {
        return MathUtils_1.MathUtils.Lerp(-this.Iup, 0, t)
    }
    scp(t, i = .3) {
        var s;
        this.bdC && (this.ocp || (this.ocp = new LguiFloatTween_1.LguiFloatTween), s = this.bdC.GetAnchorOffsetX() ?? 0, Math.abs(s - t) < .01 || (this.ocp.BindUpdateTween(t => {
            this.bdC?.SetAnchorOffsetX(t)
        }), this.ocp.PlayTween(s, t, i)))
    }
    Refresh(t) {
        switch (t.ActionType) {
            case 0:
            case 1:
                0 === this.E0 && this.AU(t.EntityId);
                break;
            case 2:
                this.PdC(t.EntityId)
        }
    }
    AU(t) {
        var i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.KscEntities.get(t)?.KscEntity;
        i ? (this.E0 = t, this.xdC = i.SkillComp_?.AttrSet_, this.SetUiActive(!0), this.xdC && (this.BindHpDelegate(this.xdC), this.BindShieldDelegate(this.xdC))) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "未根据ksc实体id找到指定Ksc实体，无法绑定Boss血条！")
    }
    PdC(t) {
        t === this.E0 && (this.DBi(), this.E0 = 0, this.xdC = void 0, this.SetUiActive(!1))
    }
    DBi() {
        this.UnBindHpDelegate(), this.UnBindShieldDelegate()
    }
    BindHpDelegate(t) {
        this.UnBindHpDelegate(), this.h0p = (0, puerts_1.toManualReleaseDelegate)(this.lip), t.AssignAttrListen(curHpType, this.h0p), t.AssignAttrListen(maxHpType, this.h0p), this.l0p(!0)
    }
    UnBindHpDelegate() {
        void 0 !== this.xdC && (this.xdC.RemoveAttrListen(curHpType, this.h0p), this.xdC.RemoveAttrListen(maxHpType, this.h0p), (0, puerts_1.releaseManualReleaseDelegate)(this.lip), this.h0p = void 0)
    }
    l0p(t) {
        var i, s;
        this.xdC && this.bdC && (s = this.xdC.Attrs_.Get(curHpType) ?? 0, i = this.xdC.Attrs_.Get(maxHpType) ?? 1, s = this.ncp(s / i), t ? this.bdC.SetAnchorOffsetX(s) : this.scp(s))
    }
    BindShieldDelegate(t) {
        this.UnBindShieldDelegate(), this.Gdp = (0, puerts_1.toManualReleaseDelegate)(this.Odp), t.AssignAttrListen(curShieldType, this.Gdp), t.AssignAttrListen(maxShieldType, this.Gdp), this.Fdp(!0)
    }
    UnBindShieldDelegate() {
        void 0 !== this.xdC && (this.xdC.RemoveAttrListen(curShieldType, this.Gdp), this.xdC.RemoveAttrListen(maxShieldType, this.Gdp), (0, puerts_1.releaseManualReleaseDelegate)(this.Odp), this.Gdp = void 0)
    }
    Ndp(t) {
        return MathUtils_1.MathUtils.Lerp(-this.kdp, 0, t)
    }
    Vdp(t, i = .3) {
        var s;
        this.wdC && (this.qdp || (this.qdp = new LguiFloatTween_1.LguiFloatTween), s = this.wdC.GetAnchorOffsetX() ?? 0, Math.abs(s - t) < .01 || (this.qdp.BindUpdateTween(t => {
            this.wdC?.SetAnchorOffsetX(t)
        }), this.qdp.PlayTween(s, t, i)))
    }
    Fdp(t) {
        var i, s;
        this.xdC && this.wdC && (s = this.xdC.Attrs_.Get(curShieldType) ?? 0, i = this.xdC.Attrs_.Get(maxShieldType) ?? 1, s = this.Ndp(s / i), t ? this.wdC.SetAnchorOffsetX(s) : this.Vdp(s))
    }
}
exports.PinballBattleBossHpBar = PinballBattleBossHpBar;
//# sourceMappingURL=PinballBattleBossHpBar.js.map