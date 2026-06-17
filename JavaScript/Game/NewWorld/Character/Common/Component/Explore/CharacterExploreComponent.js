"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s) {
    var h, o = arguments.length,
        n = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(h = t[r]) && (n = (o < 3 ? h(n) : 3 < o ? h(e, i, n) : h(e, i)) ||
            n);
    return 3 < o && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterExploreComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RouletteController_1 = require("../../../../../Module/Roulette/RouletteController"),
    GrapplingHookPointDefine_1 = require("../../../Custom/Components/Define/GrapplingHookPointDefine"),
    BaseExploreComponent_1 = require("./BaseExploreComponent"),
    MANIPULATE_VISION_ID = 1003,
    MANIPULATE_SKILL_ID_MAP = new Set([210007]),
    HOOK_SKILL_ID_MAP = new Set([100020, 100021, 100022, 200004, 210130, 100024, 210032]);
let CharacterExploreComponent = class CharacterExploreComponent extends BaseExploreComponent_1.BaseExploreComponent {
    constructor() {
        super(...arguments), this.yJl = void 0, this.SJl = void 0, this.Zeg = void 0, this.k4r = !1, this.Unu =
            void 0, this.uSf = !1, this.orn = !0, this.rrn = !1, this.N4r = !1, this.G4r = !1, this.Vlg = 0,
            this.Hlg = 0, this.jlg = 0, this.$lg = 0, this.j4r = void 0, this.M6l = t => {
                t.IsDriver && t.PassengerEntity === this.Entity && (this.uSf = !0, this.HighlightLogic
                    ?.HideHighlightExploreSkill(), this.OnExploreComponentDisable("主控角色进入载具"))
            }, this.E6l = t => {
                t.IsDriver && t.PassengerEntity === this.Entity && (this.uSf = !1, this
                    .OnExploreComponentEnable("主控角色离开载具"))
            }, this.fHe = (t, e) => {
                this.uSf || e !== t && (e?.Id === this.Entity.Id ? this.OnExploreComponentDisable(
                    "OnRoleGoDown") : t.Id === this.Entity.Id && this.OnExploreComponentEnable(
                    "OnRoleGoUp"))
            }, this.a7r = () => {
                var t;
                this.N4r = !1, this.G4r = !1, ModelManager_1.ModelManager.RouletteModel
                    .CurrentExploreSkillId === GrapplingHookPointDefine_1.HOOK_VISION_ID ? this.rrn && (this
                        .UpdateHookIconTag(!0, this.FocusTarget?.GetTagId(),
                            "切换到钩锁技能且NeedAddTag为真时, 添加定点钩索可用标签"), this.UpdateHookIconHighlightTag(!0, this
                            .FocusTarget?.GetHighlightTagId())) : (t = ModelManager_1.ModelManager.RouletteModel
                        .OnSettingExploreSkillIdList)[t.length - 1] === GrapplingHookPointDefine_1
                    .HOOK_VISION_ID ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 48,
                        "请求切换钩锁中忽略目标清除") : (this.UpdateHookIconTag(!1, void 0, "切换到非钩锁技能时，删除定点钩索可用标签"), this
                        .UpdateHookIconHighlightTag(!1, void 0), this.FocusTarget && (this.FocusTarget
                            .ChangeHookPointState(0), this.FocusTarget = void 0))
            }, this.itg = () => {
                this.FocusTarget && this.FocusTargetLegalExceptSkill ? this.$lg !== this.FocusTarget.Entity
                    .Id && (this.$lg = this.FocusTarget.Entity.Id, this.N4r = !0) : (this.N4r = !1, this.$lg =
                        0, this.jlg = 0, this.n5r(0))
            }, this.s5r = (t, e, i) => {
                (this.k4r = i) || (t ? (this.G4r = !0, this.j4r = e.GetComponent(1), this.Hlg = e.Id) : (this
                    .G4r = !1, this.j4r = void 0, this.Hlg = 0, this.Vlg = 0, this.n5r(1)))
            }, this.ene = (t, e) => {
                const i = ModelManager_1.ModelManager.ExploreModel;
                var s;
                this.Unu.has(e) && (this.FocusTarget && this.FocusTargetLegalExceptSkill ? this.m5r(0) : this
                    .G4r ? this.m5r(1) : (i.ResetExplodeSkillId(3, "OnCharSkillEnd"), s = i
                        .GetTopLayerExplodeSkillId(), RouletteController_1.RouletteController
                        .ExploreSkillSetRequest(s, t => {
                            i.AutoResetSkillFinished = !0, this.FocusTarget && this
                                .FocusTargetLegalExceptSkill || this.UpdateHookIconTag(!1, void 0,
                                    "(角色)钩锁技能结束且当前选中钩锁点无效, 删除定点钩索可用标签")
                        }, !0)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79,
                        "[CharacterExploreComponent] OnCharSkillEnd", ["EndSkillId", e], ["FocusTarget",
                            this.FocusTarget
                        ], ["FocusTargetLegalExceptSkill", this.FocusTargetLegalExceptSkill], [
                            "ManipulateFound", this.G4r
                        ], ["OldSkill", ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId], [
                            "TopLayerSkillId", i.GetTopLayerExplodeSkillId()
                        ]), this.NeedChangeTargetState = !0, EventSystem_1.EventSystem.RemoveWithTarget(this
                        .Entity, EventDefine_1.EEventName.OnSkillEnd, this.ene))
            }
    }
    get NeedChangeTargetState() {
        return this.orn
    }
    set NeedChangeTargetState(t) {
        (this.orn = t) && this.FocusTarget && this.FocusTarget.ChangeHookPointState(this
            .FocusTargetLegalExceptSkill ? 1 : 2)
    }
    OnStart() {
        return this.LogKey = "(角色)探索组件", super.OnStart(), this.CheckDisableComponent() || (this.yJl = this
            .Entity.GetComponent(72), this.SJl = this.Entity.GetComponent(73), this.Zeg = this.Entity
            .GetComponent(110), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this
                .fHe), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                EventDefine_1.EEventName.OnLeaveVehicle, this.E6l)), !0
    }
    OnEnd() {
        return super.OnEnd(), this.CheckDisableComponent() || (EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnChangeRole, this.fHe), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem
            .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), this
            .OnExploreComponentDisable("OnEnd")), !0
    }
    CheckDisableComponent() {
        return !this.ActorComponent?.IsRoleAndCtrlByMe
    }
    OnExploreComponentEnable(t) {
        return !!super.OnExploreComponentEnable(t) && (this.k4r = !1, EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnChangeSelectedExploreId, this.a7r), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnManipulateSwitchToNewTarget, this.s5r), !0)
    }
    OnExploreComponentDisable(t) {
        return !!super.OnExploreComponentDisable(t) && (EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.OnChangeSelectedExploreId, this.a7r), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.OnManipulateSwitchToNewTarget, this.s5r), !0)
    }
    OnTick() {
        return this._5r(), !0
    }
    _5r() {
        void 0 === this.yJl?.CurSelectedEntity && void 0 === this.SJl?.GetCurrentTarget && this.G4r && (this
                .G4r = !1, this.j4r = void 0, this.Hlg = 0, this.Vlg = 0), !this.FocusTarget?.Valid && this
            .N4r && (this.N4r = !1, this.$lg = 0, this.jlg = 0), (this.N4r || this.G4r) && (this.N4r !== this
                .G4r ? this.u5r() : this.c5r())
    }
    u5r() {
        this.N4r && this.$lg !== this.jlg && this.FocusTargetLegalExceptSkill ? (this.m5r(0), this
            .NeedChangeTargetState = !0) : this.G4r && this.Hlg !== this.Vlg && (this.m5r(1), this
            .NeedChangeTargetState = !1)
    }
    c5r() {
        var t, e, i;
        this.k4r ? this.m5r(1) : (i = this.ActorComponent.ActorLocationProxy, e = this.FocusTarget.HookLocation,
            t = this.j4r.ActorLocationProxy, e = Vector_1.Vector.DistSquared(i, e), i = Vector_1.Vector
            .DistSquared(i, t), Math.abs(e - i) < Number.EPSILON || i < e ? (this.Hlg !== this.Vlg && this
                .m5r(1), this.NeedChangeTargetState = !1) : (this.$lg !== this.jlg && this
                .FocusTargetLegalExceptSkill && this.m5r(0), this.NeedChangeTargetState = !0))
    }
    SetDataFromOldRole(t) {
        t = t.Entity.GetComponent(60);
        this.uSf = t.uSf, t.IsLockingTarget ? this.ForceLockTarget(t.FocusTarget, "上场角色继承下场角色锁定目标") : (this
                .FocusTarget = t.FocusTarget, this.FocusTargetLegal = t.FocusTargetLegal), this
            .PendingHighlightSkill = t.PendingHighlightSkill, t.HighlightLogic ? (this.HighlightLogic = t
                .HighlightLogic, t.HighlightLogic = void 0, this.HighlightLogic?.Init(this)) : this
            .InitHighlightHandle(), t.CurrentIconTagId && this.UpdateHookIconTag(!0, t.CurrentIconTagId,
                "上场角色继承下场角色Tag"), t.CurrentIconHighlightTagId && this.UpdateHookIconHighlightTag(!0, t
                .CurrentIconHighlightTagId)
    }
    SendHookMovePushProxy() {
        this.SendHookMovePush()
    }
    SendHookTargetRequestProxy(t, e) {
        this.SendHookTargetRequest(t, e)
    }
    SendHookEndRequestProxy(t) {
        this.SendHookEndRequest(t)
    }
    SetIsHookEndByInterruptProxy(t) {
        this.IsHookEndByInterrupt = t
    }
    OnDetectedTargetChanged(t) {
        t?.Valid && t !== this.FocusTarget && t.ChangeHookPointState(0), this.FocusTarget?.Valid && this
            .NeedChangeTargetState && this.FocusTarget.ChangeHookPointState(this.FocusTargetLegalExceptSkill ?
                1 : 2), this.itg(), void 0 !== this.FocusTarget && this.FocusTargetLegalExceptSkill ?
            ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId !== GrapplingHookPointDefine_1
            .HOOK_VISION_ID ? this.rrn = !0 : this.FocusTargetLegal ? (this.UpdateHookIconTag(!0, this
                .FocusTarget?.GetTagId(), "(角色)当前选中的钩锁点有效"), this.UpdateHookIconHighlightTag(!0, this
                .FocusTarget?.GetHighlightTagId())) : (ModelManager_1.ModelManager.ExploreModel
                .AutoResetSkillFinished && this.UpdateHookIconTag(!1, void 0, "(角色)当前选中的钩锁点无效，且不需要等待切换技能"), this
                .UpdateHookIconHighlightTag(!1, void 0)) : (this.rrn = !1, ModelManager_1.ModelManager
                .ExploreModel.AutoResetSkillFinished && this.UpdateHookIconTag(!1, void 0,
                    "(角色)当前未选中点，且不需要等待切换技能"), this.UpdateHookIconHighlightTag(!1, void 0)), this.Zeg
            .OnDetectedTargetChanged()
    }
    m5r(t) {
        let e = 0;
        switch (t) {
            case 0:
                e = GrapplingHookPointDefine_1.HOOK_VISION_ID, this.jlg = this.$lg;
                break;
            case 1:
                e = MANIPULATE_VISION_ID, this.Vlg = this.Hlg
        }
        this.d5r(e) && ((t = ModelManager_1.ModelManager.ExploreModel)
            .CheckNeedChangeSkill(e, 3) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79,
                    "[CharacterExploreComponent] TryChangeSkill", ["OldSkill", ModelManager_1.ModelManager
                        .RouletteModel.CurrentExploreSkillId
                    ], ["NewSkill", e], ["Id", this.Entity.Id]), RouletteController_1.RouletteController
                .ExploreSkillSetRequest(e, void 0, !0), t.AutoResetSkillFinished = !1), t.SetExploreSkillId(
                e, 3, "角色探索组件自动切换技能"))
    }
    n5r(t) {
        if (this.N4r) this.m5r(0), this.NeedChangeTargetState = !0;
        else if (!this.G4r) {
            const e = ModelManager_1.ModelManager.ExploreModel;
            if (e.ExistAutoLayerSkill())
                if (this.C5r(t)) {
                    if (void 0 !== t) {
                        switch (t) {
                            case 0:
                                this.Unu = HOOK_SKILL_ID_MAP;
                                break;
                            case 1:
                                this.Unu = MANIPULATE_SKILL_ID_MAP
                        }
                        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
                            .OnSkillEnd, this.ene) || EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                            EventDefine_1.EEventName.OnSkillEnd, this.ene)
                    }
                } else {
                    e.ResetExplodeSkillId(3, "CheckExit");
                    t = e.GetTopLayerExplodeSkillId();
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79,
                            "[CharacterExploreComponent] CheckExit", ["OldSkill", ModelManager_1.ModelManager
                                .RouletteModel.CurrentExploreSkillId
                            ], ["NewSkill", t], ["Id", this.Entity.Id]), RouletteController_1.RouletteController
                        .ExploreSkillSetRequest(t, t => {
                            e.AutoResetSkillFinished = !0
                        }, !0), this.NeedChangeTargetState = !0
                }
            else e.AutoResetSkillFinished = !0
        }
    }
    d5r(t) {
        return ModelManager_1.ModelManager.RouletteModel.UnlockExploreSkillDataMap.has(t)
    }
    C5r(t) {
        var e;
        return !!this.SkillComponent.CurrentSkill && (e = this.SkillComponent.CurrentSkill.SkillId, !(0 !== t ||
            !HOOK_SKILL_ID_MAP.has(e)) || !(1 !== t || !MANIPULATE_SKILL_ID_MAP.has(e)))
    }
};
CharacterExploreComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(60)], CharacterExploreComponent),
    exports.CharacterExploreComponent = CharacterExploreComponent;
//# sourceMappingURL=CharacterExploreComponent.js.map
