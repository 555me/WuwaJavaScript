"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DollGrabShowcaseController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    DollGrabItemsCsvById_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemsCsvById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils"),
    UiManager_1 = require("../../Ui/UiManager"),
    DollGrabDefine_1 = require("./DollGrabDefine");
class DollGrabShowcaseController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 93,
                "[DollGrabMachineController] 初始化"), ModelManager_1.ModelManager.DollGrabModel
                .LoadDollGrabMachineGlobalConfig(), !0
        }
        static StartDollGrabShowcaseView(e) {
            var o;
            this.xhp || ((o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.ShowcaseEntityId)) &&
                o.Entity ? (this.vjp = o.Entity.GetComponent(374), this.vjp ? this.OpenAllViewCamera(e => {
                    this.xhp = !0, TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(
                        "DollGrabShowcaseView"), UiManager_1.UiManager.OpenView(
                        "DollGrabShowcaseView"), this.vjp.OnStartShowcaseGameplay()
                }) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                    "[DollGrabShowcase] 娃娃展示柜实体没有SceneItemDollGrabShowcaseComponent组件")) : Log_1.Log
                .CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabShowcase] 娃娃展示柜实体不存在", [
                    "entityId", e.ShowcaseEntityId
                ]))
        }
        static OpenAllViewCamera(e) {
            var o, t;
            this.vjp && ((o = this.vjp.Entity.GetComponent(218)) ? (t = this.vjp.AllViewCameraInfo) && (MathUtils_1
                    .MathUtils.CommonTempVector.Set(t.PosAndRot.X ?? 0, t.PosAndRot.Y ?? 0, t.PosAndRot.Z ?? 0),
                    MathUtils_1.MathUtils.CommonTempRotator.Set(t.PosAndRot.Pitch ?? 0, t.PosAndRot.A ?? 0, t
                        .PosAndRot.Roll ?? 0), t = new DollGrabDefine_1.DollGrabCameraConfig(MathUtils_1
                        .MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempRotator, .5, .5, !0, !0, t
                        .Fov ?? 0), ModelManager_1.ModelManager.DollGrabModel.ExecuteAdjustPlayerCamera(o, t,
                        DollGrabDefine_1.SHOWCASE_CAMERA_REASON, e)) : Log_1.Log.CheckError() && Log_1.Log
                .Error("DollGrabMachine", 93, "[DollGrabShowcase] 娃娃展示柜实体没有SceneItemActorComponent组件"))
        }
        static OnClickMoveInput(e, o) {
            if (0 === o) switch (e) {
                case "向左移动":
                    this.vjp.OpenDollViewCamera(350001);
                    break;
                case "向右移动":
                    this.vjp.OpenDollViewCamera(350002)
            } else switch (e) {
                case "向左移动":
                case "向右移动":
                    this.vjp.CloseDollViewCamera()
            }
        }
        static OnClickEsc() {
            UiManager_1.UiManager.CloseView("DollGrabShowcaseView"), this.xhp = !1, ModelManager_1.ModelManager
                .DollGrabModel.ExecuteRestorePlayerCamera(DollGrabDefine_1.SHOWCASE_CAMERA_REASON), this.vjp
                .OnEndShowcaseGameplay(), this.vjp = void 0
        }
        static OnNotifyDollDelivery(e) {
            for (const t of e.$fp) {
                var o = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(t);
                o ? this.AKp.has(o.ShowcaseBelongType) ? this.AKp.get(o.ShowcaseBelongType)
                    .OnNotifyDollDelivery(t) : (this.DKp.has(o.ShowcaseBelongType) || this.DKp.set(o
                            .ShowcaseBelongType, []), this.DKp.get(o.ShowcaseBelongType)
                        .push(t)) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                        "[OnNotifyDollDelivery] 交付娃娃信息配置缺失", ["ItemId", t])
            }
        }
        static OnClickDelivery() {
            var e;
            this.vjp && ((e = Protocol_1.Aki.Protocol.P3p.create())
                .Hfp = this.vjp.PdDataId, Net_1.Net.Call(17521, e, e => {
                    if (void 0 !== e)
                        if (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
                            for (const o of e.$fp) this.vjp && this.vjp.HandleDeliveryInfo(o, !0);
                        else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                            "[OnClickDelivery] 交付请求失败", ["errorCode", e.Q4n])
                }))
        }
        static RegisterShowcase(e) {
            if (!this.AKp.has(e.BelongType) && (this.AKp.set(e.BelongType, e), this.DKp.has(e.BelongType))) {
                for (const o of this.DKp.get(e.BelongType)) e.OnNotifyDollDelivery(o);
                this.DKp.delete(e.BelongType)
            }
        }
        static UnregisterShowcase(e) {
            this.AKp.has(e.BelongType) && this.AKp.delete(e.BelongType)
        }
    }(exports.DollGrabShowcaseController = DollGrabShowcaseController)
    .vjp = void 0, DollGrabShowcaseController.xhp = !1, DollGrabShowcaseController.DKp = new Map,
    DollGrabShowcaseController.AKp = new Map;
//# sourceMappingURL=DollGrabShowcaseController.js.map
