"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotAreaCheck = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    AreaByAreaId_1 = require("../../../Core/Define/ConfigQuery/AreaByAreaId"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    BinItem_1 = require("../../LevelGamePlay/BinTest/BinItem");
class AutoPilotAreaCheck {
    constructor() {
        this.$we = new Map
    }
    Init() {
        var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("AutoPilotAreas");
        if (e && 0 !== e.length)
            for (const t of e) {
                var o = AreaByAreaId_1.configAreaByAreaId.GetConfig(t);
                if (o && !StringUtils_1.StringUtils.IsEmpty(o.EdgeWallName)) {
                    const r = o.EdgeWallName + "_C",
                        i = o.MapConfigId,
                        n = new BinItem_1.BinItem;
                    n.MapId = i, n.InitCallback = () => {
                        if (n && n.BinSet && n.TestPoints) {
                            let e = this.$we.get(i);
                            e || (e = new Set, this.$we.set(i, e)), e.add(n), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "BinMap添加边界", ["Path", r])
                        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "BinMap添加边界出错", ["Path", r])
                    }, n.Init(r)
                }
            } else Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "AutoPilotAreas为空")
    }
    BinTest(e, o) {
        o = this.$we.get(o);
        if (o)
            for (const t of o)
                if (t.BinTest(e)) return !0;
        return !1
    }
    Clear() {
        this.$we.clear()
    }
}
exports.AutoPilotAreaCheck = AutoPilotAreaCheck;
//# sourceMappingURL=AutoPilotAreaCheck.js.map