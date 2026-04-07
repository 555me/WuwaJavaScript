"use strict";
var __decorate = this && this.__decorate || function(e, t, i, n) {
    var s, o = arguments.length,
        h = o < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(e, t, i, n);
    else
        for (var r = e.length - 1; 0 <= r; r--)(s = e[r]) && (h = (o < 3 ? s(h) : 3 < o ? s(t, i, h) : s(t, i)) || h);
    return 3 < o && h && Object.defineProperty(t, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiRoleOrnamentComponent = void 0;
const DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    SkeletalObserverManager_1 = require("../../../SkeletalObserver/SkeletalObserverManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelUtil_1 = require("../../UiModelUtil"),
    UiModelComponentBase_1 = require("../UiModelComponentBase"),
    UiModelComponentInterface_1 = require("../UiModelComponentInterface");
let UiRoleOrnamentComponent = class UiRoleOrnamentComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.mBr = void 0, this.ywr = void 0, this.n$t = void 0, this.JqC = new Map, this.ZqC = new Map, this.OnRoleMeshLoadComplete = () => {
            this.eOC()
        }, this.OnRoleConfigIdChange = () => {
            this.RefreshModels()
        }, this.OnRoleIdChange = () => {
            this.RefreshModels()
        }
    }
    OnInit() {
        this.mBr = this.Owner.CheckGetComponent(13), this.ywr = this.Owner.CheckGetComponent(0), this.n$t = this.Owner.CheckGetComponent(1)
    }
    OnStart() {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete, this.OnRoleMeshLoadComplete), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelSetMorphTypeComplete, this.OnRoleMeshLoadComplete), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelRoleConfigIdChange, this.OnRoleConfigIdChange), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelRoleDataIdChange, this.OnRoleIdChange)
    }
    OnEnd() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete, this.OnRoleMeshLoadComplete), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelSetMorphTypeComplete, this.OnRoleMeshLoadComplete), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelRoleConfigIdChange, this.OnRoleConfigIdChange), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelRoleDataIdChange, this.OnRoleIdChange);
        for (const e of this.ZqC.values()) SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(e);
        this.ZqC.clear(), this.JqC.clear()
    }
    RefreshModels(e) {
        e = e?.length ? e : UiModelUtil_1.UiModelUtil.GetSkinWearingOrnamentModelIds(this.mBr.RoleDataId, this.mBr.RoleSkinId);
        if (e?.length) {
            var t, i, n = new Set(e);
            for (const s of n) this.JqC.set(s, 1), this.ZqC.get(s) ? this.tOC(s) : ((i = (t = SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(24)).Model.CheckGetComponent(41)).SetAttachActorComponent(this.n$t), i.LoadModelByModelId(s, 0, !1, () => {
                this.iOC(s), 1 === this.JqC.get(s) && this.tOC(s)
            }), this.ZqC.set(s, t));
            for (const o of this.ZqC.keys()) n.has(o) || this.JqC.set(o, 0), this.iOC(o)
        } else this.HideAllOrnaments()
    }
    iOC(e) {
        1 === this.JqC.get(e) ? this.ShowOrnamentByModelId(e) : this.HideOrnamentByModelId(e)
    }
    eOC() {
        for (const e of this.ZqC.keys()) this.tOC(e)
    }
    tOC(e) {
        var t, i, n;
        2 === this.ywr.GetModelLoadState() && (n = this.ZqC.get(e)) && (t = this.n$t.MainMeshComponent, i = this.rOC(e), (n = n.Model?.CheckGetComponent(1))?.Actor?.K2_AttachToComponent(t, i, 0, 0, 0, !1), n?.Actor?.K2_SetActorRelativeTransform(this.GetAttachTransform(e), !1, void 0, !1))
    }
    oOC(e) {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, e.toString())
    }
    rOC(e, t) {
        return this.oOC(e).AttachSocket.Get(t ?? 0)
    }
    GetAttachTransform(e, t) {
        return this.oOC(e).AttachTrans.Get(t ?? 0)
    }
    OnModelDitherEffectChange(e) {
        this.SetDitherEffect(e)
    }
    SetDitherEffect(e) {
        for (const t of this.ZqC.values())(t.Model?.CheckGetComponent(0))?.SetDitherEffect(e)
    }
    ShowRoleOrnaments() {
        for (const e of this.ZqC.keys()) 1 === this.JqC.get(e) && this.ShowOrnamentByModelId(e)
    }
    ShowAllOrnaments() {
        for (const e of this.ZqC.keys()) this.ShowOrnamentByModelId(e)
    }
    HideAllOrnaments() {
        for (const e of this.ZqC.keys()) this.HideOrnamentByModelId(e)
    }
    ShowOrnamentByModelId(e) {
        var t = this.ZqC.get(e);
        t && (this.JqC.set(e, 1), (t = (e = t.Model).CheckGetComponent(0))?.GetVisible() || (t?.SetVisible(!0), UiModelUtil_1.UiModelUtil.SetVisible(e, !0)))
    }
    HideOrnamentByModelId(e) {
        var t = this.ZqC.get(e);
        t && (this.JqC.set(e, 0), (t = (e = t.Model).CheckGetComponent(0))?.GetVisible()) && (t?.SetVisible(!1), UiModelUtil_1.UiModelUtil.SetVisible(e, !1))
    }
    OnModelVisibleChange(e) {
        e ? this.ShowRoleOrnaments() : this.HideAllOrnaments()
    }
};
UiRoleOrnamentComponent = __decorate([(0, UiModelComponentInterface_1.RegisterUiModelComponentImplements)(0, 1), (0, UiModelComponentDefine_1.RegisterUiModelComponent)(24)], UiRoleOrnamentComponent), exports.UiRoleOrnamentComponent = UiRoleOrnamentComponent;
//# sourceMappingURL=UiRoleOrnamentComponent.js.map