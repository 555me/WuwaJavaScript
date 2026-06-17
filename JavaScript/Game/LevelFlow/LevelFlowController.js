"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowController = void 0;
const Protocol_1 = require("../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    Net_1 = require("../../Core/Net/Net"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    LevelFlowResourceManager_1 = require("./LevelFlowResourceManager");
class LevelFlowController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerUiTimeDilation, this.Mdm), !0
        }
        static InitTaskTreeInfo(e, o) {
            ModelManager_1.ModelManager.LevelFlowModel.InitTaskTreeInfo(e, o)
        }
        static StartLevelFlow(e = 0) {
            ModelManager_1.ModelManager.LevelFlowModel.InitTiTanLevelFlowInfo(), ModelManager_1.ModelManager
                .LevelFlowModel.StartLevelFlow(e)
        }
        static ResetLevelFlow(e = !1) {
            ModelManager_1.ModelManager.LevelFlowModel.ResetLevelFlow(e)
        }
        static OnTick(e) {
            ModelManager_1.ModelManager.LevelFlowModel.OnTick(e), LevelFlowResourceManager_1
                .LevelFlowResourceManager.OnTick(e)
        }
        static OnClear() {
            return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TriggerUiTimeDilation, this.Mdm), !0
        }
        static LevelFlowTeleportRequest(e, o) {
            var r = Protocol_1.Aki.Protocol.O$m.create();
            r.d9n = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), r.C9n = MathUtils_1.MathUtils.BigIntToLong(
                    ModelManager_1.ModelManager.LevelFlowModel.TreeIncId), r.b5n = ModelManager_1.ModelManager
                .LevelFlowModel.TreeNodeId, r.dTs = e, Net_1.Net.Call(26466, r, e => {
                    e ? e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.BEs, 29141), o(!1)) : o(!0) : o(!1)
                })
        }
        static LevelFlowAddBuffRequest(e) {
            var o;
            ModelManager_1.ModelManager.LevelFlowModel.IsEnd || !(o = ModelManager_1.ModelManager
                    .GeneralLogicTreeModel.GetBehaviorTree(ModelManager_1.ModelManager.LevelFlowModel.TreeIncId)) ||
                !(o = o.GetBlackBoard()) || o.ContainTag(6) || o.ContainTag(9) || o.ContainTag(10) || ((o =
                        Protocol_1.Aki.Protocol.wxf.create())
                    .d9n = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), o.C9n = MathUtils_1.MathUtils
                    .BigIntToLong(ModelManager_1.ModelManager.LevelFlowModel.TreeIncId), o.b5n = ModelManager_1
                    .ModelManager.LevelFlowModel.TreeNodeId, o.$As = e, Net_1.Net.Call(29936, o, e => {
                        e && e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                            .ErrorCodeController.OpenErrorCodeTipView(e.BEs, 16179)
                    }))
        }
        static LevelFlowRemoveBuffRequest(e) {
            var o;
            ModelManager_1.ModelManager.LevelFlowModel.IsEnd || !(o = ModelManager_1.ModelManager
                    .GeneralLogicTreeModel.GetBehaviorTree(ModelManager_1.ModelManager.LevelFlowModel.TreeIncId)) ||
                !(o = o.GetBlackBoard()) || o.ContainTag(6) || o.ContainTag(9) || o.ContainTag(10) || ((o =
                        Protocol_1.Aki.Protocol.hMg.create())
                    .d9n = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), o.C9n = MathUtils_1.MathUtils
                    .BigIntToLong(ModelManager_1.ModelManager.LevelFlowModel.TreeIncId), o.b5n = ModelManager_1
                    .ModelManager.LevelFlowModel.TreeNodeId, o.$As = e, Net_1.Net.Call(20090, o, e => {
                        e && e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                            .ErrorCodeController.OpenErrorCodeTipView(e.BEs, 16781)
                    }))
        }
    }(exports.LevelFlowController = LevelFlowController)
    .Mdm = () => {
        LevelFlowResourceManager_1.LevelFlowResourceManager.OnTimeDilationChange()
    };
//# sourceMappingURL=LevelFlowController.js.map
