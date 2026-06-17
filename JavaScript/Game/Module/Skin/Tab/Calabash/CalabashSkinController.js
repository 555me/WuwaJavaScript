"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CalabashSkinController = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../../../Ui/Base/UiControllerBase"),
    UiModelUtil_1 = require("../../../UiModel/UiModelUtil"),
    CalabashSkinDefine_1 = require("./CalabashSkinDefine");
class CalabashSkinController extends UiControllerBase_1.UiControllerBase {
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, this.Q5e)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, this.Q5e)
        }
        static OnRegisterNetEvent() {
            Net_1.Net.Register(19839, e => {
                ModelManager_1.ModelManager.CalabashSkinModel.NotifyAddUnlockSkinData(e.bBs),
                    ControllerHolder_1.ControllerHolder.InventoryController.AddCalabashSkinItemData(e.bBs)
            }), Net_1.Net.Register(18310, e => {
                ModelManager_1.ModelManager.CalabashSkinModel.NotifyCurrentEquippedSkinId(e.Z7n)
            }), Net_1.Net.Register(28765, e => {
                var r = MathUtils_1.MathUtils.LongToNumber(e.F4n),
                    t = e.dUd?.cUd ?? 0,
                    e = (Log_1.Log.CheckInfo() && Log_1.Log.Info("CalabashSkin", 10, "服务器下发葫芦皮肤", [
                        "CalabashSkinId", e.dUd?.cUd
                    ], ["ServerEntityId", r]), ModelManager_1.ModelManager.CreatureModel.GetEntity(r)),
                    r = e?.Entity.GetComponent(0),
                    r = (r?.Valid && (r.HuluSkinId = t), e?.Entity.GetComponent(88));
                r?.Valid && r.OnEntityHuluSkinChangeNotify(t)
            })
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(19839), Net_1.Net.UnRegister(18310), Net_1.Net.UnRegister(28765)
        }
        static RBd() {
            var e = Protocol_1.Aki.Protocol.aUd.create();
            Net_1.Net.Call(16689, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15017) : (ModelManager_1
                        .ModelManager.CalabashSkinModel.NotifyCalabashSkinData(e.mUd, e.fUd),
                        ControllerHolder_1.ControllerHolder.InventoryController
                        .InitCalabashSkinItemData(e.fUd)))
            })
        }
        static async RequestCalabashSkinTakeOn(e) {
            const r = new CustomPromise_1.CustomPromise;
            var t = Protocol_1.Aki.Protocol.nUd.create();
            return t.Z7n = e, Net_1.Net.Call(17363, t, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17292), r.SetResult(!1)) : (
                    ModelManager_1.ModelManager.CalabashSkinModel.NotifyCurrentEquippedSkinId(e.Z7n), r
                    .SetResult(!0)) : r.SetResult(!1)
            }), r.Promise
        }
        static SelectedCalabashSkinChange(e, r, o, t = CalabashSkinDefine_1.DEFAULT_CALABASH_SKIN_CASE) {
            if (o) {
                const a = o.CheckGetComponent(35);
                a.SetSkinId(r, e);
                r = a.ModelId;
                const n = o.CheckGetComponent(1),
                    i = (n?.SetTransformByTag(t), ConfigManager_1.ConfigManager.SkinConfig.GetCalabashTransformById(
                        a.TransformId));
                o.CheckGetComponent(2)
                    ?.LoadModelByModelId(r, !0, () => {
                        UiModelUtil_1.UiModelUtil.SetVisible(o, !0);
                        var e = Vector_1.Vector.Create(i.Location.X, i.Location.Y, i.Location.Z),
                            r = Rotator_1.Rotator.Create(i.Rotation.Y, i.Rotation.Z, i.Rotation.X),
                            t = Vector_1.Vector.Create(i.Size.X, i.Size.Y, i.Size.Z),
                            e = Transform_1.Transform.Create(r.Quaternion(), e, t),
                            t = (n?.MainMeshComponent?.D_K2_SetRelativeTransform(e.ToUeTransform(), !1, void 0,
                                    !1), UiModelUtil_1.UiModelUtil.SetRenderingMaterial(o, CalabashSkinDefine_1
                                    .CALABASH_SWITCH_MATERIAL_ID), UiModelUtil_1.UiModelUtil
                                .PlayEffectAtRootComponentByPath(o, a.EffectPath), o.CheckGetComponent(9));
                        t.SetRotateParam(i.RotateTime, 2, !1), t.StartRotate(), r.Set(i.AxisRotate.X, i
                            .AxisRotate.Y, i.AxisRotate.Z), n?.Actor?.K2_SetActorRotation(r.ToUeRotator(), !
                            1)
                    })
            }
        }
    }(exports.CalabashSkinController = CalabashSkinController)
    .Q5e = () => {
        CalabashSkinController.RBd()
    };
//# sourceMappingURL=CalabashSkinController.js.map
