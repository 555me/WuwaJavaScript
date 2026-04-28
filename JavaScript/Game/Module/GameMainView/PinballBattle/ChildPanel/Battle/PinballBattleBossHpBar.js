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
    curShieldType = 4,
    maxShieldType = 50;
class PinballBattleBossHpBar extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.E0 = 0, this.vJa = void 0, this.xdC = void 0, this.bdC = void 0, this.wdC = void 0, this.Iup = 0, this.ocp = void 0, this.kdp = 0, this.qdp = void 0, this.Gdp = void 0, this.Odp = (i, t) => {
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
    ncp(i) {
        return MathUtils_1.MathUtils.Lerp(-this.Iup, 0, i)
    }
    scp(i, t = .3) {
        var s;
        this.bdC && (this.ocp || (this.ocp = new LguiFloatTween_1.LguiFloatTween), s = this.bdC.GetAnchorOffsetX() ?? 0, Math.abs(s - i) < .01 || (this.ocp.BindUpdateTween(i => {
            this.bdC?.SetAnchorOffsetX(i)
        }), this.ocp.PlayTween(s, i, t)))
    }
    Refresh(i) {
        switch (i.ActionType) {
            case 0:
            case 1:
                var t;
                void 0 === this.vJa ? (this.AU(i.EntityId), t = i.CurHp / i.MaxHp, t = this.ncp(t), this.bdC?.SetAnchorOffsetX(t)) : (t = i.CurHp / i.MaxHp, t = this.ncp(t), this.scp(t));
                break;
            case 2:
                this.PdC(i.EntityId)
        }
    }
    AU(i) {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.KscEntities.get(i)?.KscEntity;
        t ? (this.E0 = i, this.vJa = t, this.xdC = t.SkillComp_?.AttrSet_, this.SetUiActive(!0), this.xdC && this.BindShieldDelegate(this.xdC)) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "未根据ksc实体id找到指定Ksc实体，无法绑定Boss血条！")
    }
    PdC(i) {
        i === this.E0 && (this.DBi(), this.E0 = 0, this.vJa = void 0, this.xdC = void 0, this.SetUiActive(!1))
    }
    DBi() {
        this.UnBindShieldDelegate()
    }
    BindShieldDelegate(i) {
        this.UnBindShieldDelegate(), this.Gdp = (0, puerts_1.toManualReleaseDelegate)(this.Odp), i.AssignAttrListen(curShieldType, this.Gdp), i.AssignAttrListen(maxShieldType, this.Gdp), this.Fdp(!0)
    }
    UnBindShieldDelegate() {
        void 0 !== this.xdC && (this.xdC.RemoveAttrListen(curShieldType, this.Gdp), this.xdC.RemoveAttrListen(maxShieldType, this.Gdp), (0, puerts_1.releaseManualReleaseDelegate)(this.Odp), this.Gdp = void 0)
    }
    Ndp(i) {
        return MathUtils_1.MathUtils.Lerp(-this.kdp, 0, i)
    }
    Vdp(i, t = .3) {
        var s;
        this.wdC && (this.qdp || (this.qdp = new LguiFloatTween_1.LguiFloatTween), s = this.wdC.GetAnchorOffsetX() ?? 0, Math.abs(s - i) < .01 || (this.qdp.BindUpdateTween(i => {
            this.wdC?.SetAnchorOffsetX(i)
        }), this.qdp.PlayTween(s, i, t)))
    }
    Fdp(i) {
        var t, s;
        this.xdC && this.wdC && (s = this.xdC.Attrs_.Get(curShieldType) ?? 0, t = this.xdC.Attrs_.Get(maxShieldType) ?? 1, s = this.Ndp(s / t), i ? this.wdC.SetAnchorOffsetX(s) : this.Vdp(s))
    }
}
exports.PinballBattleBossHpBar = PinballBattleBossHpBar;
//# sourceMappingURL=PinballBattleBossHpBar.js.map