"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HandBookController = void 0;
const MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    HandBookDefine_1 = require("./HandBookDefine");
class HandBookController extends UiControllerBase_1.UiControllerBase {
        static SetPhantomMeshShow(e, t) {}
        static SetWeaponMeshShow(e, t) {}
        static SetMonsterMeshShow(e, t) {}
        static SetAnimalMeshShow(e, t) {}
        static ClearEffect() {
            this.Uei && (EffectSystem_1.EffectSystem.StopEffectById(this.Uei,
                "[HandBookController.ClearEffect] StopEffect", !1), this.Uei = 0)
        }
        static OnRegisterNetEvent() {
            Net_1.Net.Register(21693, e => {
                ModelManager_1.ModelManager.HandBookModel.UpdateHandBookActiveStateMap(e.h5n, e.cws), e
                    .dws && (this.Aei(e.h5n, e.cws), e.h5n === ModelManager_1.ModelManager.HandBookModel
                        .GetServerHandBookType(2)) && (2 === (e = ConfigManager_1.ConfigManager
                            .HandBookConfig.GetGeographyHandBookConfig(e.cws.s5n))
                        ?.GeographyTabType ? this.ShowPanoramicPointUnlockTips(e) : this.Pei(e))
            })
        }
        static Aei(e, t) {
            let a = "";
            e === Protocol_1.Aki.Protocol.N6s.Proto_Photograph && (e = ConfigManager_1.ConfigManager.HandBookConfig
                .GetPlotHandBookConfig(t.s5n), a = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e
                .Name) ?? ""), a.length
        }
        static Pei(e) {
            var t = [],
                a = [],
                o = [],
                r = [],
                n = [],
                i = (t.push(e.Texture), ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(2, e.Id)),
                i = (n.push(i.CreateTime), a.push(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e
                        .Descrtption)), o.push(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Name)),
                    ConfigManager_1.ConfigManager.HandBookConfig.GetGeographyTypeConfig(e.Type)),
                e = (r.push(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.TypeDescription)),
                    new HandBookDefine_1.HandBookPhotoData),
                i = (e.DescrtptionText = a, e.TypeText = r, e.NameText = o, e.HandBookType = 2, e.Index = 0, e
                    .TextureList = t, e.DateText = n, {
                        ScreenShot: !1,
                        IsPlayerInfoVisible: !1,
                        IsHiddenBattleView: !1,
                        HandBookPhotoData: e,
                        GachaData: void 0
                    });
            UiManager_1.UiManager.OpenView("PhotoSaveView", i)
        }
        static async SendIllustratedRedDotRequest() {
            var e = Protocol_1.Aki.Protocol.pos.create(),
                e = await Net_1.Net.CallAsync(29427, e);
            e && ModelManager_1.ModelManager.HandBookModel.InitHandBookRedDotList(e._ws)
        }
        static async SendIllustratedInfoRequestAsync(e) {
            var t = Protocol_1.Aki.Protocol.Sos.create(),
                a = (t.E9n = ModelManager_1.ModelManager.HandBookModel.GetServerHandBookTypeList(e), await Net_1.Net
                    .CallAsync(16357, t));
            if (a) {
                ModelManager_1.ModelManager.HandBookModel.ClearHandBookActiveStateMap();
                var o = a.uws.length;
                for (let e = 0; e < o; e++) {
                    var r = a.uws[e];
                    ModelManager_1.ModelManager.HandBookModel.InitHandBookActiveStateMap(r.h5n, r.lws)
                }
                await Promise.resolve()
            }
        }
        static async SendIllustratedInfoRequest(e) {
            var t = Protocol_1.Aki.Protocol.Sos.create(),
                a = (t.E9n = ModelManager_1.ModelManager.HandBookModel.GetServerHandBookTypeList(e), await Net_1.Net
                    .CallAsync(16357, t));
            if (a) {
                ModelManager_1.ModelManager.HandBookModel.ClearHandBookActiveStateMap();
                var o = a.uws.length;
                for (let e = 0; e < o; e++) {
                    var r = a.uws[e];
                    ModelManager_1.ModelManager.HandBookModel.InitHandBookActiveStateMap(r.h5n, r.lws)
                }
            }
        }
        static SendIllustratedReadRequest(t, e) {
            const a = Protocol_1.Aki.Protocol.Los.create();
            a.h5n = ModelManager_1.ModelManager.HandBookModel.GetServerHandBookType(t), a.s5n = e, Net_1.Net.Call(
                18465, a, e => {
                    e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17286, e.lvs) : ModelManager_1
                        .ModelManager.HandBookModel.UpdateRedDot(t, a.s5n))
                })
        }
        static SendIllustratedUnlockRequest(e, t) {
            var a = Protocol_1.Aki.Protocol.yos.create();
            a.h5n = ModelManager_1.ModelManager.HandBookModel.GetServerHandBookType(e), a.s5n = t, Net_1.Net.Call(
                29853, a, e => {
                    e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28542, e.lvs)
                })
        }
        static GetCollectProgress(e) {
            var t;
            return 7 === e ? ModelManager_1.ModelManager.HandBookModel.GetQuestCount() : 10 === e ? ModelManager_1
                .ModelManager.HandBookModel.GetRoleHandBookCount() : 0 === e ? ModelManager_1.ModelManager
                .HandBookModel.GetMonsterCount() : 3 === e ? [t = ModelManager_1.ModelManager.HandBookModel
                    .GetAllHandBookWeaponIdList()
                    .length + ModelManager_1.ModelManager.HandBookModel.GetAllHandBookWeaponSkinIdList()
                    .length, t
                ] : [ModelManager_1.ModelManager.HandBookModel.GetCollectCount(e), this.GetCollectProgressMax(e)]
        }
        static GetCollectProgressMax(e) {
            let t = this.uhd.get(e);
            if (t) return t;
            switch (e) {
                case 0:
                    var a = ConfigManager_1.ConfigManager.HandBookConfig.GetMonsterHandBookConfigList() ?? [];
                    t = 0;
                    for (const o of a) o.IsSkin || 0 < o.OriginalFormInfoId || t++;
                    break;
                case 1:
                    t = ConfigManager_1.ConfigManager.HandBookConfig.GetPhantomHandBookConfig()
                        .length;
                    break;
                case 2:
                    t = ConfigManager_1.ConfigManager.HandBookConfig.GetAllGeographyHandBookConfig()
                        .length;
                    break;
                case 4:
                    t = ConfigManager_1.ConfigManager.HandBookConfig.GetAnimalHandBookConfigList()
                        .length;
                    break;
                case 5:
                    t = ConfigManager_1.ConfigManager.HandBookConfig.GetItemHandBookConfigList()
                        .length;
                    break;
                case 6:
                    t = ConfigManager_1.ConfigManager.HandBookConfig.GetAllChipHandBookConfig()
                        .length;
                    break;
                case 11:
                    t = ConfigManager_1.ConfigManager.HandBookConfig.GetNounTypeConfigAll()
                        .length;
                    break;
                default:
                    return 0
            }
            return this.uhd.set(e, t ?? 0), t ?? 0
        }
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlayerSenseTargetEnter, this.xei)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlayerSenseTargetEnter, this.xei)
        }
        static wei(e) {
            e = ConfigManager_1.ConfigManager.HandBookConfig.GetAnimalHandBookConfigByMeshId(e);
            return !!e && !ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(4, e.Id)
        }
        static async RoleIllustratedInfoRequest() {
            var e = Protocol_1.Aki.Protocol.Xad.create(),
                e = await Net_1.Net.CallAsync(27633, e);
            e && (ModelManager_1.ModelManager.HandBookModel.RefreshRoleHandBookOpenTime(e.zad), ModelManager_1
                .ModelManager.HandBookModel.RefreshWeaponHandBookOpenTime(e.Jad))
        }
        static ShowPanoramicPointUnlockTips(e) {
            e && (e = {
                ConfigId: e.Id
            }, UiManager_1.UiManager.OpenView("PanoramicPointUnlockTipsView", e))
        }
    }(exports.HandBookController = HandBookController)
    .Uei = 0, HandBookController.uhd = new Map, HandBookController.xei = e => {
        var e = EntitySystem_1.EntitySystem.Get(e);
        e && (e = e.GetComponent(0)) && e.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Animal && (e = e
            .GetModelId(), HandBookController.wei(e)) && HandBookController.SendIllustratedUnlockRequest(4, e)
    };
//# sourceMappingURL=HandBookController.js.map
