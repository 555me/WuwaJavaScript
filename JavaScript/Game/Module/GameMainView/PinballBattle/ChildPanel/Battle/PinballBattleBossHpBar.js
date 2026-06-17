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
        super(...arguments), this.E0 = 0, this.oCC = void 0, this.zgC = void 0, this.ZgC = void 0, this.QLp = 0,
            this.EAp = void 0, this.ckp = 0, this.dkp = void 0, this.xt0 = void 0, this.mkp = void 0, this.Rup =
            (t, i) => {
                this.Bt0()
            }, this.gkp = (t, i) => {
                this.fkp()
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
        this.zgC = this.GetSprite(0), this.QLp = this.zgC?.Width ?? 0, this.ZgC = this.GetSprite(1), this.ckp =
            this.ZgC?.Width ?? 0
    }
    OnBeforeDestroy() {
        this.DBi(), this.EAp?.Destroy(), this.dkp?.Destroy()
    }
    IAp(t) {
        return MathUtils_1.MathUtils.Lerp(-this.QLp, 0, t)
    }
    TAp(t, i = .3) {
        var s;
        this.zgC && (this.EAp || (this.EAp = new LguiFloatTween_1.LguiFloatTween), s = this.zgC
            .GetAnchorOffsetX() ?? 0, Math.abs(s - t) < .01 || (this.EAp.BindUpdateTween(t => {
                this.zgC?.SetAnchorOffsetX(t)
            }), this.EAp.PlayTween(s, t, i)))
    }
    Refresh(t) {
        switch (t.ActionType) {
            case 0:
            case 1:
                0 === this.E0 && this.AU(t.EntityId);
                break;
            case 2:
                this.eCC(t.EntityId)
        }
    }
    AU(t) {
        var i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.KscEntities.get(t)
            ?.KscEntity;
        i ? (this.E0 = t, this.oCC = i.SkillComp_?.AttrSet_, this.SetUiActive(!0), this.oCC && (this
                .BindHpDelegate(this.oCC), this.BindShieldDelegate(this.oCC))) : Log_1.Log.CheckError() && Log_1
            .Log.Error("PinballBattle", 90, "未根据ksc实体id找到指定Ksc实体，无法绑定Boss血条！")
    }
    eCC(t) {
        t === this.E0 && (this.DBi(), this.E0 = 0, this.oCC = void 0, this.SetUiActive(!1))
    }
    DBi() {
        this.UnBindHpDelegate(), this.UnBindShieldDelegate()
    }
    BindHpDelegate(t) {
        this.UnBindHpDelegate(), this.xt0 = (0, puerts_1.toManualReleaseDelegate)(this.Rup), t.AssignAttrListen(
            curHpType, this.xt0), t.AssignAttrListen(maxHpType, this.xt0), this.Bt0(!0)
    }
    UnBindHpDelegate() {
        void 0 !== this.oCC && (this.oCC.RemoveAttrListen(curHpType, this.xt0), this.oCC.RemoveAttrListen(
                maxHpType, this.xt0), (0, puerts_1.releaseManualReleaseDelegate)(this.Rup), this.xt0 =
            void 0)
    }
    Bt0(t) {
        var i, s;
        this.oCC && this.zgC && (s = this.oCC.Attrs_.Get(curHpType) ?? 0, i = this.oCC.Attrs_.Get(maxHpType) ??
            1, s = this.IAp(s / i), t ? this.zgC.SetAnchorOffsetX(s) : this.TAp(s))
    }
    BindShieldDelegate(t) {
        this.UnBindShieldDelegate(), this.mkp = (0, puerts_1.toManualReleaseDelegate)(this.gkp), t
            .AssignAttrListen(curShieldType, this.mkp), t.AssignAttrListen(maxShieldType, this.mkp), this.fkp(!
                0)
    }
    UnBindShieldDelegate() {
        void 0 !== this.oCC && (this.oCC.RemoveAttrListen(curShieldType, this.mkp), this.oCC.RemoveAttrListen(
                maxShieldType, this.mkp), (0, puerts_1.releaseManualReleaseDelegate)(this.gkp), this.mkp =
            void 0)
    }
    Ckp(t) {
        return MathUtils_1.MathUtils.Lerp(-this.ckp, 0, t)
    }
    pkp(t, i = .3) {
        var s;
        this.ZgC && (this.dkp || (this.dkp = new LguiFloatTween_1.LguiFloatTween), s = this.ZgC
            .GetAnchorOffsetX() ?? 0, Math.abs(s - t) < .01 || (this.dkp.BindUpdateTween(t => {
                this.ZgC?.SetAnchorOffsetX(t)
            }), this.dkp.PlayTween(s, t, i)))
    }
    fkp(t) {
        var i, s;
        this.oCC && this.ZgC && (s = this.oCC.Attrs_.Get(curShieldType) ?? 0, i = this.oCC.Attrs_.Get(
            maxShieldType) ?? 1, s = this.Ckp(s / i), t ? this.ZgC.SetAnchorOffsetX(s) : this.pkp(s))
    }
}
exports.PinballBattleBossHpBar = PinballBattleBossHpBar;
//# sourceMappingURL=PinballBattleBossHpBar.js.map
