"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponSkinController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../../../Ui/Base/UiControllerBase"),
    WeaponSkinDefine_1 = require("./WeaponSkinDefine");
class WeaponSkinController extends UiControllerBase_1.UiControllerBase {
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, this.Q5e)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, this.Q5e)
        }
        static Wil() {
            var e = new Protocol_1.Aki.Protocol._ss;
            Net_1.Net.Call(28027, Protocol_1.Aki.Protocol._ss.create(e), e => {
                e && ModelManager_1.ModelManager.WeaponSkinModel.NotifyWeaponSkinData(e.qxs)
            })
        }
        static OnRegisterNetEvent() {
            Net_1.Net.Register(20482, e => {
                e && (e.wVn ? ModelManager_1.ModelManager.WeaponSkinModel.NotifyAllUnlockSkinData(e.bBs) :
                    ModelManager_1.ModelManager.WeaponSkinModel.SetUnlockSkinData(e.bBs))
            }), Net_1.Net.Register(24994, e => {
                e && (ModelManager_1.ModelManager.WeaponSkinModel.DeleteWeaponSkinData(e.Q6n), Log_1.Log
                    .CheckInfo()) && Log_1.Log.Info("WeaponSkin,", 10, "武器皮肤卸载成功", ["roleId", e.Q6n])
            }), Net_1.Net.Register(17627, e => {
                var t = MathUtils_1.MathUtils.LongToNumber(e.F4n);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 4, "服务器下发武器皮肤", ["WeaponSkinId", e
                    .lI_?.yI_
                ], ["ServerEntityId", t]);
                t = ModelManager_1.ModelManager.CreatureModel.GetEntity(t)
                    .Entity.GetComponent(88);
                t && t.OnEntityEquipSkinChangeNotify(e)
            }), Net_1.Net.Register(29892, e => {
                for (const o of e.zDc) {
                    var t = MathUtils_1.MathUtils.LongToNumber(o.F4n);
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 4, "服务器下发翱翔与滑翔翼皮肤", ["FlySkinId",
                        o.cGc
                    ], ["ServerEntityId", t]);
                    t = ModelManager_1.ModelManager.CreatureModel.GetEntity(t)
                        .Entity.GetComponent(88);
                    if (!t) return;
                    t.OnEntitySoarWingOrParaglidingSkinChangeNotify(o)
                }
            }), Net_1.Net.Register(24613, this.TOd)
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(20482), Net_1.Net.UnRegister(24994), Net_1.Net.UnRegister(17627), Net_1.Net
                .UnRegister(29892), Net_1.Net.UnRegister(24613)
        }
        static Jsl(t, o) {
            var e = Protocol_1.Aki.Protocol.tg_.create();
            e.R5n = Protocol_1.Aki.Protocol.kR_.create(), e.R5n.mjn = t, e.R5n.Zsl = o, Net_1.Net.Call(22995, e,
                e => {
                    e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager
                            .WeaponSkinModel.EquipWeaponSkinData(e.Gxs), Log_1.Log.CheckInfo() && Log_1.Log
                            .Info("WeaponSkin,", 10, "武器皮肤装备成功", ["roleId", t], ["skinId", o])) :
                        ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                            26458))
                })
        }
        static eal(e) {
            var t;
            !e || e <= 0 || ((t = Protocol_1.Aki.Protocol.rg_.create())
                .mjn = e, Net_1.Net.Call(24828, t, e => {
                    e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15216)
                }))
        }
        static SendEquipSkinRequest(e, t) {
            !e || e <= 0 || (t === WeaponSkinDefine_1.WEAPON_SKIN_DEFAULT_ID ? WeaponSkinController.eal(e) :
                WeaponSkinController.Jsl(e, t))
        }
    }(exports.WeaponSkinController = WeaponSkinController)
    .Q5e = () => {
        WeaponSkinController.Wil()
    }, WeaponSkinController.TOd = e => {
        ModelManager_1.ModelManager.WeaponSkinModel.RefreshUnlockSkinData(e.bBs)
    };
//# sourceMappingURL=WeaponSkinController.js.map
