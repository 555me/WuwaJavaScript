"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleStrengthItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FormationAttributeController_1 = require("../../../Abilities/FormationAttributeController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MotorcycleAutoMovingItem_1 = require("./MotorcycleAutoMovingItem"),
    StrengthItemBase_1 = require("./StrengthItemBase"),
    CLOSE_ANIM_TIME = 250,
    PRELOAD_SINGLE_STRENGTH_ITEM_COUNT = 3,
    autoAcceleratorTagId = 285518931,
    autoNitrogenTagId = -904464547;
class MotorcycleStrengthItem extends StrengthItemBase_1.StrengthItemBase {
    constructor() {
        super(...arguments), this.mii = !0, this.uRl = !0, this.Rhm = !1, this.Rjt = !1, this.bld = !1, this.yni = 0, this.Eii = 0, this.Sii = 1, this.dii = [], this.Mni = 0, this.Sni = 0, this.gii = new UE.Rotator(0, 0, 0), this.x2f = !1, this.xii = void 0, this.uAl = void 0, this.Pni = (t, i, s) => {
            this.xni()
        }, this.bni = (t, i, s) => {
            this.xni()
        }, this.whm = (t, i) => {
            this.Rhm !== i && (this.Rhm = i, this.Lri())
        }, this.YAl = (t, i) => {
            this.Rjt !== i && (this.Rjt = i, this.wke(), this.Lri())
        }, this.Yst = (t, i) => {
            this.bld !== i && (this.bld = i, this.Lri())
        }, this.B2f = !1, this.k2f = !1, this.Ruc = void 0, this.Auc = 0, this.CJm = void 0, this.q2f = void 0, this.O2f = !1, this.G2f = !1, this.MotorcycleTagTaskList = [], this.Duc = t => {
            this.Uuc(), this.F2f(), this.Buc()
        }, this.sJm = t => {
            this.F2f(), this.Buc()
        }, this.N2f = (t, i) => {
            this.O2f = i, this.Buc()
        }, this.V2f = (t, i) => {
            this.G2f = i, this.Buc()
        }
    }
    GetResourceId() {
        return "UiItem_EnergyRide"
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Ruc = new MotorcycleAutoMovingItem_1.MotorcycleAutoMovingItem, await this.Ruc.CreateByActorAsync(this.GetItem(10).GetOwner())
    }
    OnStart() {
        for (let t = 0; t < PRELOAD_SINGLE_STRENGTH_ITEM_COUNT; t++) this.bii(0 === t);
        this.yni = CommonParamById_1.configCommonParamById.GetIntConfig("LowEndurancePercent") / CommonDefine_1.RATE_10000, this.Eii = CommonParamById_1.configCommonParamById.GetIntConfig("MotorcycleSingleStrengthValue"), this.Sii = CommonParamById_1.configCommonParamById.GetIntConfig("MotorcycleMaxSingleStrengthItemCount"), this.InitTweenAnim(7), this.InitTweenAnim(8), super.OnStart(), this.x2f = !1, this.GetItem(9).SetAlpha(0), this.Uuc(!0), this.F2f(), this.Buc(!0), this.xni(!0)
    }
    async OnBeforeHideAsync() {
        this.uAl ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("HudUnit", 17, "重复隐藏摩托车体力条") : (this.Gii(), this.uAl = new CustomPromise_1.CustomPromise, this.xii = TimerSystem_1.TimerSystem.Delay(() => {
            this.xii = void 0, this.uAl && (this.uAl.SetResult(), this.uAl = void 0)
        }, CLOSE_ANIM_TIME, MotorcycleStrengthItem.Xii), await this.uAl.Promise)
    }
    OnBeforeDestroy() {
        this.Gii(), this.H2f(), super.OnBeforeDestroy()
    }
    OnAddEvents() {
        FormationAttributeController_1.FormationAttributeController.AddValueListener(14, this.Pni), FormationAttributeController_1.FormationAttributeController.AddMaxListener(14, this.bni), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorcycleAutoAcceleratorSettingChanged, this.Duc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorcycleAutoNitrogenSettingChanged, this.Duc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.sJm)
    }
    OnRemoveEvents() {
        FormationAttributeController_1.FormationAttributeController.RemoveValueListener(14, this.Pni), FormationAttributeController_1.FormationAttributeController.RemoveMaxListener(14, this.bni), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorcycleAutoAcceleratorSettingChanged, this.Duc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorcycleAutoNitrogenSettingChanged, this.Duc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.sJm)
    }
    OnAddEntityEvents() {
        var t;
        this.RoleData && (t = this.RoleData.GameplayTagComponent) && (this.ListenForTagAddOrRemove(t, 346080557, this.whm), this.ListenForTagAddOrRemove(t, 961093495, this.YAl), this.ListenForTagAddOrRemove(t, -919634824, this.Yst))
    }
    OnRefreshRoleData() {
        this.RoleData && (this.Rhm = this.RoleData?.GameplayTagComponent?.HasTag(346080557) ?? !1, this.Rjt = this.RoleData?.GameplayTagComponent?.HasTag(961093495) ?? !1, this.bld = this.RoleData?.GameplayTagComponent?.HasTag(-919634824) ?? !1, this.wke(), this.Lri())
    }
    bii(t = !1) {
        var i = this.GetItem(3),
            s = this.GetItem(4);
        let e = void 0;
        return e = t ? s : LguiUtil_1.LguiUtil.DuplicateActor(s.GetOwner(), i).GetComponentByClass(UE.UIItem.StaticClass()), this.dii.push(e), e
    }
    xni(t = !1) {
        var i = FormationAttributeController_1.FormationAttributeController.GetValue(14),
            s = FormationAttributeController_1.FormationAttributeController.GetMax(14);
        let e = i !== this.Mni;
        e && (this.Mni = i), s !== this.Sni && (e = !0, this.Sni = s, this.kii(s)), e && this.GetSprite(1).SetFillAmount(i / s), this.Bni(t)
    }
    kii(t) {
        let i = Math.floor(t / this.Eii);
        i > this.Sii && (i = this.Sii);
        for (let t = 0; t < this.dii.length; t++) {
            var s = this.dii[t],
                e = t < i;
            s.IsUIActiveSelf() !== e && s.SetUIActive(e)
        }
        this.qni()
    }
    qni() {
        let t = Math.floor(this.Sni / this.Eii);
        var s = 360 / (t = t > this.Sii ? this.Sii : t);
        let e = 0;
        for (let i = 0; i < t; i++) {
            let t = this.dii[i];
            t = t || this.bii(), this.gii.Yaw = e, t.SetUIRelativeRotation(this.gii), e += s
        }
    }
    Bni(t = !1) {
        var i = this.Mni,
            s = this.Sni,
            e = i / s > this.yni,
            e = (this.fRl(e, t), s <= i);
        this.uRl === e && !t || (this.uRl = e, this.Lri())
    }
    fRl(t, i = !1) {
        this.mii === t && !i || (this.mii = t, (i = this.GetSprite(1)).SetChangeColor(!t, i.changeColor), (i = this.GetSprite(2)).SetChangeColor(!t, i.changeColor))
    }
    Lri() {
        var t = !this.bld && (this.Rjt || this.Rhm && !this.uRl),
            i = !this.bld && this.Ruc.GetTargetVisible(),
            i = t || i;
        this.SetActive(i), this.x2f && !t ? (this.x2f = !1, this.StopTweenAnim(7), this.PlayTweenAnim(8)) : !this.x2f && t && (this.x2f = !0, this.StopTweenAnim(8), this.PlayTweenAnim(7)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "摩托车体力条显隐", ["visible", i], ["IsHideTag", this.bld], ["IsLock", this.Rjt], ["IsDriving", this.Rhm], ["IsFullState", this.uRl])
    }
    wke() {
        this.GetItem(6)?.SetUIActive(this.Rjt)
    }
    Gii() {
        this.xii && (TimerSystem_1.TimerSystem.Remove(this.xii), this.xii = void 0), this.uAl && (this.uAl.SetResult(), this.uAl = void 0)
    }
    Tick(t) {
        this.Buc()
    }
    Uuc(t = !1) {
        var i = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData;
        this.B2f === i.AutoAcceleratorSettingEnable && this.k2f === i.AutoNitrogenSettingEnable || (this.B2f = i.AutoAcceleratorSettingEnable, this.k2f = i.AutoNitrogenSettingEnable, this.B2f) || this.k2f || this.kuc(0, 0, t)
    }
    F2f() {
        var t;
        this.CJm = void 0, this.ClearMotorcycleTagTask(), (this.B2f || this.k2f) && (t = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData).IsDriving && (this.CJm = t.MotorcycleEntityHandle, this.CJm?.Valid ? (this.q2f = this.CJm.Entity.GetComponent(215), this.O2f = this.q2f?.HasTag(autoAcceleratorTagId) ?? !1, this.G2f = this.q2f?.HasTag(autoNitrogenTagId) ?? !1, this.ListenForMotorcycleTagAddOrRemove(this.q2f, autoAcceleratorTagId, this.N2f), this.ListenForMotorcycleTagAddOrRemove(this.q2f, autoNitrogenTagId, this.V2f)) : this.q2f = void 0)
    }
    ListenForMotorcycleTagAddOrRemove(t, i, s) {
        t = t.ListenForTagAddOrRemove(i, s);
        t && this.MotorcycleTagTaskList.push(t)
    }
    ClearMotorcycleTagTask() {
        for (const t of this.MotorcycleTagTaskList) t.EndTask();
        this.MotorcycleTagTaskList.length = 0
    }
    Buc(t = !1) {
        if (this.B2f || this.k2f) {
            var i = this.CJm?.Entity?.GetComponent(264);
            if (i) {
                if (this.k2f) {
                    if (this.G2f) return void this.kuc(4, 1, t);
                    var s = i.GetNitroBoostInfo();
                    if (s) {
                        var e = s.GetDuration(),
                            s = s.GetCurrentTime();
                        if (0 < s) return void this.kuc(3, s / e, t)
                    }
                }
                if (this.B2f) {
                    if (this.O2f) return void this.kuc(2, 1, t);
                    s = i.GetHoldThrottleInfo();
                    if (s) {
                        e = s.GetDuration(), i = s.GetCurrentTime();
                        if (0 < i) return void this.kuc(1, i / e, t)
                    }
                }
                this.kuc(0, 0, t)
            }
        }
    }
    kuc(t, i = 0, s = !1) {
        this.Ruc && (this.Auc === t ? 3 === this.Auc ? this.Ruc.SetPercentNitrogen(i) : 1 === this.Auc && this.Ruc.SetPercentAccelerator(i) : (this.Auc = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "摩托车体力条自动油门氮气状态切换", ["state", t]), 0 === t ? this.Ruc.SetVisible(!1) : (this.Ruc.SetVisible(!0), this.Ruc.SetNitrogen(t = 4 === t || 3 === t), t ? this.Ruc.SetPercentNitrogen(i) : this.Ruc.SetPercentAccelerator(i)), s || this.Lri()))
    }
    H2f() {
        this.ClearMotorcycleTagTask(), this.CJm = void 0, this.q2f = void 0
    }
}(exports.MotorcycleStrengthItem = MotorcycleStrengthItem).Xii = Stats_1.Stat.Create("MotorcycleStrengthCloseAnim");
//# sourceMappingURL=MotorcycleStrengthItem.js.map