"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorFightRankAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorFightRank_1 = require("../Config/MotorFightRank"),
    DB = "db_motorfight.db",
    FILE = "m.摩托战斗_局外.xlsx",
    TABLE = "MotorFightRank",
    COMMAND = "select BinData from `MotorFightRank`",
    KEY_PREFIX = "MotorFightRankAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorFightRankAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configMotorFightRankAll.GetConfigList");
exports.configMotorFightRankAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var t;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), t =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var n = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                i = MotorFightRank_1.MotorFightRank.getRootAsMotorFightRank(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(i.buffer)));
                e.push(i)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorFightRankAll.js.map
