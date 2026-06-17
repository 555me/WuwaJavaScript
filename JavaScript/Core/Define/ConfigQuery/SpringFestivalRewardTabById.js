"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSpringFestivalRewardTabById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SpringFestivalRewardTab_1 = require("../Config/SpringFestivalRewardTab"),
    DB = "db_spring26.db",
    FILE = "c.3.1春节活动外围.xlsx",
    TABLE = "SpringFestivalRewardTab",
    COMMAND = "select BinData from `SpringFestivalRewardTab` where Id=?",
    KEY_PREFIX = "SpringFestivalRewardTabById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSpringFestivalRewardTabById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSpringFestivalRewardTabById.GetConfig"),
    CONFIG_STAT_PREFIX = "configSpringFestivalRewardTabById.GetConfig(";
exports.configSpringFestivalRewardTabById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            e = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (i) {
                var t = KEY_PREFIX + `#${n})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), e) {
                    const a = SpringFestivalRewardTab_1.SpringFestivalRewardTab
                        .getRootAsSpringFestivalRewardTab(new byte_buffer_1.ByteBuffer(new Uint8Array(t
                            .buffer)));
                    return i && (e = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SpringFestivalRewardTabById.js.map
