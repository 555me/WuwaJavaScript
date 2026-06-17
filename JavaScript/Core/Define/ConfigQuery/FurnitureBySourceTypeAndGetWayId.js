"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFurnitureBySourceTypeAndGetWayId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    Furniture_1 = require("../Config/Furniture"),
    DB = "db_furniture.db",
    FILE = "j.家具DIY玩法.xlsx",
    TABLE = "Furniture",
    COMMAND = "select BinData from `Furniture` where SourceType=? AND GetWayId=?",
    KEY_PREFIX = "FurnitureBySourceTypeAndGetWayId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFurnitureBySourceTypeAndGetWayId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configFurnitureBySourceTypeAndGetWayId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configFurnitureBySourceTypeAndGetWayId.GetConfigList(";
exports.configFurnitureBySourceTypeAndGetWayId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${n})`),
            i = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (t) {
                var r = KEY_PREFIX + `#${o}#${n})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (a) return e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, n, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["SourceType", o], [
                            "GetWayId", n
                        ])) break;
                    var C = void 0;
                    if ([i, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["SourceType",
                            o], ["GetWayId", n]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...
                            logPair), e?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    C = Furniture_1.Furniture.getRootAsFurniture(new byte_buffer_1.ByteBuffer(new Uint8Array(C
                        .buffer)));
                    a.push(C)
                }
                return t && (r = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, a, a
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FurnitureBySourceTypeAndGetWayId.js.map
