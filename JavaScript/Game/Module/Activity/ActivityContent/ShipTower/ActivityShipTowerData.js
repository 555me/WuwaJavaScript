"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityShipTowerData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ServerStorageUtil_1 = require("../../../../ServerStorage/ServerStorageUtil"),
    ActivityData_1 = require("../../ActivityData");
class ActivityShipTowerData extends ActivityData_1.ActivityBaseData {
    OnInit(e) {
        ServerStorageUtil_1.ServerStorageUtil.OverrideLocalNumberToServerNumber(LocalStorageDefine_1
            .ELocalStoragePlayerKey.ShipTowerSeason, Protocol_1.Aki.Protocol.Wjg.Proto_ShipTowerSeason)
    }
    GetExDataRedPointShowState() {
        return this.HasNewCycle() || ModelManager_1.ModelManager.ShipTowerModel.IsCanReceiveAward()
    }
    HasNewCycle() {
        var e = ModelManager_1.ModelManager.ShipTowerModel.CurSeason;
        return !(e <= 0) && (ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_ShipTowerSeason)
            .Get() ?? 0) < e
    }
    GetExDataFinishShowState() {
        return ModelManager_1.ModelManager.ShipTowerModel.IsRewardAllReceived
    }
}
exports.ActivityShipTowerData = ActivityShipTowerData;
//# sourceMappingURL=ActivityShipTowerData.js.map
