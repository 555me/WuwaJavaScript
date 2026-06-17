"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKingShipBuffById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KingShipBuff_1 = require("../Config/KingShipBuff"),
    DB = "db_kingship.db",
    FILE = "w.王权.xlsx",
    TABLE = "KingShipBuff",
    COMMAND = "select BinData from `KingShipBuff` where Id = ?",
    KEY_PREFIX = "KingShipBuffById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKingShipBuffById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configKingShipBuffById.GetConfig"),
    CONFIG_STAT_PREFIX = "configKingShipBuffById.GetConfig(";
exports.configKingShipBuffById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (i, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`),
            f = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (n) {
                var t = KEY_PREFIX + `#${i})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (e) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (f = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i])) {
                t = void 0;
                if ([f, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), f) {
                    const e = KingShipBuff_1.KingShipBuff.getRootAsKingShipBuff(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(t.buffer)));
                    return n && (f = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(f, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KingShipBuffById.js.map
