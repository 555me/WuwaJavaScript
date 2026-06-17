"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponController = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    RoleController_1 = require("../RoleUi/RoleController"),
    WeaponSkinDefine_1 = require("../Skin/Tab/Weapon/WeaponSkinDefine"),
    LoadAsyncPromise_1 = require("../UiComponent/LoadAsyncPromise"),
    UiModelUtil_1 = require("../UiModel/UiModelUtil");
class WeaponController extends UiControllerBase_1.UiControllerBase {
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddWeaponItem, this.QCi), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnResponseWeaponItem, this.vko), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.OnRemoveWeaponItem, this.Gdi)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddWeaponItem, this.QCi), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnResponseWeaponItem, this.vko), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnRemoveWeaponItem, this.Gdi)
        }
        static OnRegisterNetEvent() {
            Net_1.Net.Register(28769, e => {
                e && ModelManager_1.ModelManager.WeaponModel.WeaponRoleLoadEquip(e.Gxs)
            }), Net_1.Net.Register(23037, e => {
                var o = MathUtils_1.MathUtils.LongToNumber(e.F4n),
                    o = ModelManager_1.ModelManager.CreatureModel.GetEntity(o)
                    .Entity.GetComponent(88);
                o && o.OnEquipWeaponForRoleNotify(e)
            })
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(28769), Net_1.Net.UnRegister(23037)
        }
        static SendPbWeaponLevelUpRequest(e, o) {
            var t = Protocol_1.Aki.Protocol.R0s.create();
            t.w5n = e;
            for (const n of o) {
                var r = Protocol_1.Aki.Protocol.X8s.create();
                r.m9n = n.SelectedCount, r.w5n = n.IncId, r.L8n = n.ItemId, t.tHn.push(r)
            }
            Net_1.Net.Call(21426, t, e => {
                e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.WeaponModel
                    .WeaponLevelUpResponse(e) : ControllerHolder_1.ControllerHolder.ErrorCodeController
                    .OpenErrorCodeTipView(e.Q4n, 20426))
            })
        }
        static SendPbWeaponBreachRequest(t, r) {
            var e = Protocol_1.Aki.Protocol.A0s.create();
            e.w5n = t, Net_1.Net.Call(29485, e, e => {
                var o;
                e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (o = e.ujn, ModelManager_1.ModelManager
                        .WeaponModel.SetWeaponBreachData(t, o), r(o), UiManager_1.UiManager.OpenView(
                            "WeaponBreachSuccessView", t), EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.WeaponBreakUp), (o = ModelManager_1.ModelManager.WeaponModel
                            .GetWeaponDataByIncId(t))
                        ?.HasRole() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .WeaponRoleBreakUp, o.GetRoleId())) : ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18231))
            })
        }
        static SendPbResonUpRequest(o, e) {
            if (!RoleController_1.RoleController.CheckCharacterInBattleTagAndShowTips()) {
                var t = Protocol_1.Aki.Protocol.U0s.create();
                t.w5n = o, t.cjn = e;
                const r = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(o)
                    .GetResonanceLevel();
                Net_1.Net.Call(27515, t, e => {
                    e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager
                            .WeaponModel.SetWeaponResonanceData(e.w5n, e.hOs), EventSystem_1.EventSystem
                            .Emit(EventDefine_1.EEventName.WeaponResonanceSuccess, o, r)) :
                        ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e
                            .Q4n, 24253))
                })
            }
        }
        static SendPbEquipTakeOnRequest(e, o, t) {
            var r;
            RoleController_1.RoleController.CheckCharacterInBattleTagAndShowTips(!0) || !e || e <= 0 || ((r =
                    Protocol_1.Aki.Protocol.css.create())
                .R5n = Protocol_1.Aki.Protocol.v5s.create(), r.R5n.mjn = e, r.R5n.l8n = o, r.R5n.djn = t, Net_1
                .Net.Call(19665, r, e => {
                    e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager
                        .WeaponModel.WeaponRoleLoadEquip(e.Gxs) : ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20521))
                }))
        }
        static Qil(o, t, r, n, e, a, i, l = !1, s) {
            if (a)
                if (0 === o.length) Log_1.Log.CheckError() && Log_1.Log.Error("Weapon", 78, "武器模型未配置 请检查");
                else {
                    o.length !== t.length && Log_1.Log.CheckError() && Log_1.Log.Error("Weapon", 78,
                        "武器模型与索引配置长度不一致 请检查");
                    const c = new CustomPromise_1.CustomPromise,
                        d = new CustomPromise_1.CustomPromise;
                    var _ = a.GetComponent(4),
                        _ = (_ && (_.NeedSetUiScale = !0), a.CheckGetComponent(26)),
                        s = s || _.WeaponConfigId;
                    let e = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(22, s.toString());
                    void 0 === e && (e = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponModelTransformData(r));
                    const C = a.CheckGetComponent(1);
                    C?.SetTransformByTag(n);
                    _ = a.CheckGetComponent(2);
                    const M = t.length === o.length ? t[0] : 0;
                    if (_?.LoadModelByModelId(o[M], l, () => {
                            this.djd(a, e, C), c.SetResult()
                        }), this.mjd(c, d, a, e), i)
                        if (e.ShowScabbard) {
                            if (1 < o.length) {
                                s = i.CheckGetComponent(2);
                                const M = t.length === o.length ? t[1] : 1;
                                return void s.LoadModelByModelId(o[M], !1, () => {
                                    this.fjd(i, e, n), d?.SetResult()
                                })
                            }
                        } else UiModelUtil_1.UiModelUtil.SetVisible(i, !1);
                    d?.SetResult()
                }
        }
        static async mjd(e, o, t, r) {
            await Promise.all([e?.Promise, o?.Promise]);
            e = t.CheckGetComponent(9);
            e.SetRotateParam(r.RotateTime), e.StartRotate()
        }
        static SelectedWeaponSkinChange(e, o, t, r, n = !1) {
            o === WeaponSkinDefine_1.WEAPON_SKIN_DEFAULT_ID ? (e = ModelManager_1.ModelManager.WeaponModel
                .GetWeaponDataByIncId(e)
                .GetWeaponConfig(), WeaponController.Qil(e.Models, e.ModelsIndex, e.TransformId,
                    "WeaponSkinCase", "WeaponSkinCase", t.Model, r.Model, n)) : (e = ConfigManager_1
                .ConfigManager.SkinConfig.GetWeaponSkinConfig(o), WeaponController.Qil(e.Models, e.ModelsIndex,
                    e.TransformId, "WeaponSkinCase", "WeaponSkinCase", t.Model, r.Model, n, o))
        }
        static OnSelectedWeaponChange(e, o, t, r = WeaponSkinDefine_1.WEAPON_SKIN_DEFAULT_ID, n = !1) {
            var a;
            o.Model && ((a = o.Model)
                    .CheckGetComponent(26)
                    ?.SetWeaponData(e), a.CheckGetComponent(0)
                    ?.SetLoadingIconFollowState(n)), t.Model && t.Model.CheckGetComponent(26)
                .SetWeaponData(e), WeaponController.Qil(e.GetModels(r), e.GetModelsIndex(r), e.GetTransformId(r),
                    "WeaponCase", "WeaponScabbardCase", o.Model, t.Model, n, r !== WeaponSkinDefine_1
                    .WEAPON_SKIN_DEFAULT_ID ? r : void 0)
        }
        static PlayWeaponRenderingMaterial(e, o, t) {
            UiModelUtil_1.UiModelUtil.SetRenderingMaterial(o.Model, e), t && UiModelUtil_1.UiModelUtil
                .SetRenderingMaterial(t.Model, e)
        }
        static ApplyWeaponLevelMaterial(e, o, t = 0) {
            UE.BP_CharacterRenderingFunctionLibrary_C.ApplyWeaponLevelMaterial(e, o, t, e)
        }
        static async LoadCharacterRenderingFunctionLibraryAsync() {
            const e = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_CharacterRenderingFunctionLibrary_C", () => {
                e.SetResult()
            }, "Ui.WeaponUi"), await e.Promise
        }
        static async LoadWeaponLevelMaterialDataAsync(e) {
            return await new LoadAsyncPromise_1.LoadAsyncPromise(e, UE.PD_WeaponLevelMaterialDatas_C)
                .Promise
        }
        static RoleFadeIn(e, o = "RoleFadeInCurve") {
            var e = e.Model.CheckGetComponent(8),
                t = CommonParamById_1.configCommonParamById.GetIntConfig("RoleFadeInDuration");
            e?.Fade(1, 0, t, o)
        }
        static RoleFadeOut(e, o = "RoleFadeOutCurve") {
            var e = e.Model.CheckGetComponent(8),
                t = CommonParamById_1.configCommonParamById.GetIntConfig("RoleFadeOutDuration");
            e?.Fade(0, 1, t, o)
        }
    }(exports.WeaponController = WeaponController)
    .QCi = e => {
        ModelManager_1.ModelManager.WeaponModel.AddWeaponData(e)
    }, WeaponController.vko = e => {
        ModelManager_1.ModelManager.WeaponModel.AddWeaponData(e)
    }, WeaponController.Gdi = e => {
        for (const o of e) ModelManager_1.ModelManager.WeaponModel.RemoveWeaponData(o)
    }, WeaponController.djd = (e, o, t) => {
        UiModelUtil_1.UiModelUtil.SetVisible(e, !0);
        var r = Vector_1.Vector.Create(o.Location.X, o.Location.Y, o.Location.Z),
            n = Rotator_1.Rotator.Create(o.Rotation.Y, o.Rotation.Z, o.Rotation.X),
            a = Vector_1.Vector.Create(o.Size, o.Size, o.Size),
            r = Transform_1.Transform.Create(n.Quaternion(), r, a);
        t?.MainMeshComponent?.D_K2_SetRelativeTransform(r.ToUeTransform(), !1, void 0, !1), UiModelUtil_1.UiModelUtil
            .SetRenderingMaterial(e, "WeaponRootWeaponMaterialController"), UiModelUtil_1.UiModelUtil.PlayEffectOnRoot(
                e, "WeaponRootWeaponShowHideEffect"), n.Set(o.AxisRotate.Y, o.AxisRotate.Z, o.AxisRotate.X), t?.Actor
            ?.K2_SetActorRotation(n.ToUeRotator(), !1)
    }, WeaponController.fjd = (e, o, t) => {
        UiModelUtil_1.UiModelUtil.SetVisible(e, !0);
        var r = e.CheckGetComponent(1),
            t = (r.SetTransformByTag(t), Vector_1.Vector.Create(o.ScabbardOffset.X, o.ScabbardOffset.Y, o.ScabbardOffset
                .Z)),
            n = void 0 !== o.ScabbardRotationOffset,
            n = Rotator_1.Rotator.Create((n ? o.ScabbardRotationOffset : o.Rotation)
                .Y, (n ? o.ScabbardRotationOffset : o.Rotation)
                .Z, (n ? o.ScabbardRotationOffset : o.Rotation)
                .X),
            a = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Weapon", 78, "刀鞘位置及旋转偏移", ["location", t.ToString()], [
                "scabbardRotator", n.ToString()
            ]), Vector_1.Vector.Create(o.Size, o.Size, o.Size)),
            t = Transform_1.Transform.Create(n.Quaternion(), t, a),
            a = (r.MainMeshComponent?.D_K2_SetRelativeTransform(t.ToUeTransform(), !1, void 0, !1), UiModelUtil_1
                .UiModelUtil.SetRenderingMaterial(e, "WeaponRootWeaponMaterialController"), e.CheckGetComponent(9));
        a.SetRotateParam(o.RotateTime), a.StartRotate(), n.Set(o.AxisRotate.Y, o.AxisRotate.Z, o.AxisRotate.X), r?.Actor
            ?.K2_SetActorRotation(n.ToUeRotator(), !1)
    };
//# sourceMappingURL=WeaponController.js.map
