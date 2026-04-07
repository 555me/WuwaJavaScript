"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRankData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager");
class PinballRankData {
    constructor(t) {
        this.Ranking = 0, this.Name = "", this.TowerLevel = 0, this.CostTime = 0, this.HasData = !1, this.DisplayThreshold = 0, this.Formation = [], this.IsMyRank = !1, this.IsMyRank = t
    }
    SetFakeData(t, a, i, e) {
        this.Name = t, this.TowerLevel = a, this.CostTime = i, this.Ranking = e, this.HasData = !0;
        var s = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballRoleIdList() || [];
        if (0 < s.length) {
            var h = Math.min(3, s.length);
            for (let t = 0; t < h; t++) {
                var r = s[t];
                this.Formation.push({
                    RoleId: r,
                    Level: 50 + Math.floor(50 * Math.random())
                })
            }
        }
    }
    SetDataByConfig(t) {
        t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballRankConfigByTower(t);
        t && (this.TowerLevel = t.Tower || 0, this.CostTime = t.PassTime || 0, this.DisplayThreshold = t.DisplayThreshold || 0, this.HasData = !0)
    }
    SetDataByServerInfo(t) {
        t && (this.Name = t.H8n, this.TowerLevel = t.VTC, this.CostTime = t.fAs, t.ajn && Array.isArray(t.ajn) && (this.Formation = t.ajn.map(t => ({
            RoleId: t.v9n || 0,
            Level: t.Ebs || 0
        }))), this.HasData = !0)
    }
    SetMyRankData(t) {
        t ? this.SetDataByServerInfo(t) : (this.Name = ModelManager_1.ModelManager.FunctionModel.GetPlayerName(), this.HasData = !1)
    }
}
exports.PinballRankData = PinballRankData;
//# sourceMappingURL=PinballRankData.js.map