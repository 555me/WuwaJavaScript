"use strict";
var __decorate = this && this.__decorate || function(e, t, i, o) {
    var s, n = arguments.length,
        r = n < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(s = e[h]) && (r = (n < 3 ? s(r) : 3 < n ? s(t, i, r) : s(t, i)) || r);
    return 3 < n && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiMotorRoleComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    ModelUtil_1 = require("../../../../../Core/Utils/ModelUtil"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    UiModelResourcesManager_1 = require("../../../UiComponent/UiModelResourcesManager"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase"),
    UiModelComponentInterface_1 = require("../UiModelComponentInterface");
let UiMotorRoleComponent = class UiMotorRoleComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.Jxg = void 0, this.mBr = void 0, this.ywr = void 0, this.g1t = new UE.FName("SeatProp01"), this.olg = UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue, this._ii = 0, this.eBg = () => {
            this.Refresh()
        }, this.OnMotorMeshLoadComplete = () => {
            this.tBg(), this.SetActive(2 === this.ywr.GetModelLoadState())
        }
    }
    OnInit() {
        this.Jxg = UiSceneManager_1.UiSceneManager.InitRoleSystemRoleActor(21), this.mBr = this.Jxg.Model.CheckGetComponent(13), this.ywr = this.Jxg.Model.CheckGetComponent(0), this.SetActive(!1)
    }
    OnStart() {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete, this.OnMotorMeshLoadComplete), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart, this.eBg)
    }
    OnEnd() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete, this.OnMotorMeshLoadComplete), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart, this.eBg), this.iBg(), UiSceneManager_1.UiSceneManager.DestroyRoleSystemRoleActor(this.Jxg)
    }
    OnModelVisibleChange(e) {
        2 !== this.ywr.GetModelLoadState() ? this.SetActive(!1) : this.SetActive(e)
    }
    Refresh() {
        var e = this.Jxg.Model;
        const i = this.Owner.CheckGetComponent(32);
        if ("" !== i.GetAnimPath()) {
            const s = e.CheckGetComponent(14);
            this.iBg(), this.ADg(i.GetAnimPath(), o => {
                var e = i.GetRoleId(),
                    t = i.GetRoleSkinId();
                e === this.mBr.RoleConfigId && t === this.mBr.RoleSkinId || (this.SetActive(!1), s?.LoadModelByRoleConfigId(e, t, !0, () => {
                    const e = this.Owner.CheckGetComponent(0);
                    var t = this.Jxg?.Model?.CheckGetComponent(1);
                    if (t?.Actor) {
                        const e = this.Jxg?.Model?.CheckGetComponent(0);
                        var i = ModelUtil_1.ModelUtil.GetModelConfig(e.ModelConfigId);
                        t.Actor.D_K2_SetActorRelativeLocation(i.骑摩托位置偏移, !1, void 0, !1)
                    }
                    t = 2 === e?.GetModelLoadState();
                    this.SetActive(t), (this.Jxg?.Model?.CheckGetComponent(10))?.PlayAnimation(o, !0)
                }))
            })
        }
    }
    SetActive(e) {
        e && 2 === this._ii || !e && 1 === this._ii || ((this.Jxg?.Model?.CheckGetComponent(0))?.SetVisible(e), this._ii = e ? 2 : 1)
    }
    tBg() {
        var e, t = this.Owner.CheckGetComponent(1);
        2 === this.Owner.CheckGetComponent(0).GetModelLoadState() && (t = t.MainMeshComponent, (e = this.Jxg?.Model?.CheckGetComponent(1))?.Actor?.K2_AttachToComponent(t, this.g1t, 2, 2, 1, !1), e?.Actor) && (t = new UE.Rotator(0, -90, 0), e.Actor.K2_AddActorWorldRotation(t, !1, void 0, !1), t = this.Jxg?.Model?.CheckGetComponent(0), t = ModelUtil_1.ModelUtil.GetModelConfig(t.ModelConfigId), e.Actor.D_K2_SetActorRelativeLocation(t.骑摩托位置偏移, !1, void 0, !1))
    }
    ADg(t, i) {
        this.olg = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.AnimationAsset, e => {
            e ? i(e) : Log_1.Log.CheckError() && Log_1.Log.Error("UiModel", 58, "UiMotorRoleComponent LoadAnimByAnimPath animAsset is undefined", ["standAnim", t])
        }, 100, "Ui.UiSceneModel")
    }
    iBg() {
        this.olg !== UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.olg), this.olg = UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue)
    }
};
UiMotorRoleComponent = __decorate([(0, UiModelComponentInterface_1.RegisterUiModelComponentImplements)(0), (0, UiModelComponentDefine_1.RegisterUiModelComponent)(34)], UiMotorRoleComponent), exports.UiMotorRoleComponent = UiMotorRoleComponent;
//# sourceMappingURL=UiMotorRoleComponent.js.map