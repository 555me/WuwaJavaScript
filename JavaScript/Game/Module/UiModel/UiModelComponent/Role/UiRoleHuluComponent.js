"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s) {
    var n, o = arguments.length,
        h = o < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(e, t, i, s);
    else
        for (var r = e.length - 1; 0 <= r; r--)(n = e[r]) && (h = (o < 3 ? n(h) : 3 < o ? n(t, i, h) : n(t, i)) ||
            h);
    return 3 < o && h && Object.defineProperty(t, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiRoleHuluComponent = void 0;
const CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    CharacterNameDefines_1 = require("../../../../NewWorld/Character/Common/CharacterNameDefines"),
    SkeletalObserverManager_1 = require("../../../SkeletalObserver/SkeletalObserverManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase"),
    UiModelComponentInterface_1 = require("../UiModelComponentInterface");
let UiRoleHuluComponent = class UiRoleHuluComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.ywr = void 0, this.mBr = void 0, this.n$t = void 0, this.Jwr = void 0, this
            .dBr = void 0, this.g1t = CharacterNameDefines_1.CharacterNameDefines.HULU_SOCKET_NAME, this._ii =
            0, this.D4a = void 0, this.Ktc = () => {
                this.Refresh()
            }, this.OnRoleMeshLoadComplete = () => {
                this.gBr()
            }, this.OnAnsBegin = e => {
                var t = this.D4a ?? !0,
                    t = (this.SetActive(t), this.D4a = void 0, e.IsRotate && this.StartHuluRotate(), e.Socket);
                t && this.AttachHuluToRole(t)
            }, this.OnAnsEnd = e => {
                (this.dBr?.Model?.CheckGetComponent(9))
                ?.StopRotate(), this.SetActive(!1)
            }
    }
    OnInit() {
        this.mBr = this.Owner.CheckGetComponent(13), this.ywr = this.Owner.CheckGetComponent(0), this.n$t = this
            .Owner.CheckGetComponent(1), this.Jwr = this.Owner.CheckGetComponent(6), this.dBr =
            SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(5), this.SetActive(!1)
    }
    OnStart() {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete, this
            .OnRoleMeshLoadComplete), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1
            .EEventName.BeforeUiModelLoadStart, this.Ktc), this.Jwr?.RegisterAnsTrigger(
            "UiCalabashAnsContext", this.OnAnsBegin, this.OnAnsEnd)
    }
    OnEnd() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete,
                this.OnRoleMeshLoadComplete), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner,
                EventDefine_1.EEventName.BeforeUiModelLoadStart, this.Ktc), SkeletalObserverManager_1
            .SkeletalObserverManager.DestroySkeletalObserver(this.dBr)
    }
    GetHuluHandle() {
        return this.dBr
    }
    OnModelVisibleChange(e) {
        e || 2 !== this._ii || this.SetActive(!1), this.D4a = e
    }
    OnModelDitherEffectChange(e) {
        this.dBr?.Model?.CheckGetComponent(0)
            ?.SetDitherEffect(e)
    }
    Refresh() {
        var e = this.dBr.Model,
            t = e.CheckGetComponent(35),
            t = (t?.RefreshCurrentSkinData(this.mBr.RoleConfigId), t.ModelId);
        t !== e.CheckGetComponent(0)
            ?.ModelConfigId && e.CheckGetComponent(2)
            ?.LoadModelByModelId(t)
    }
    SetActive(e) {
        e && 2 === this._ii || !e && 1 === this._ii || ((this.dBr?.Model?.CheckGetComponent(0))
            ?.SetVisible(e), this._ii = e ? 2 : 1)
    }
    StartHuluRotate() {
        var e, t;
        this.dBr && (e = CommonParamById_1.configCommonParamById.GetIntConfig("hulu_rotate_time"), (t = this.dBr
                ?.Model?.CheckGetComponent(9))
            ?.SetRotateParam(e, 2, !1), t?.StartRotate())
    }
    AttachHuluToRole(e = CharacterNameDefines_1.CharacterNameDefines.HULU_CASE) {
        this.g1t = e, this.gBr()
    }
    gBr() {
        var e, t;
        2 === this.ywr.GetModelLoadState() && (e = this.n$t.MainMeshComponent, (t = this.dBr?.Model
                ?.CheckGetComponent(1))
            ?.Actor?.K2_AttachToComponent(e, this.g1t, 0, 0, 0, !1), t?.Actor
            ?.D_K2_SetActorRelativeTransform(MathUtils_1.MathUtils.DefaultTransformDouble, !1, void 0, !1))
    }
};
UiRoleHuluComponent = __decorate([(0, UiModelComponentInterface_1.RegisterUiModelComponentImplements)(0, 1), (0,
        UiModelComponentDefine_1.RegisterUiModelComponent)(20)], UiRoleHuluComponent), exports.UiRoleHuluComponent =
    UiRoleHuluComponent;
//# sourceMappingURL=UiRoleHuluComponent.js.map
