"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSurvivorsScoreRewardByActivity = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SurvivorsScoreReward_1 = require("../Config/SurvivorsScoreReward"),
    DB = "db_survivors.db",
    FILE = "x.幸存者_活动.xlsx",
    TABLE = "SurvivorsScoreReward",
    COMMAND = "select BinData from `SurvivorsScoreReward` where Activity=?",
    KEY_PREFIX = "SurvivorsScoreRewardByActivity",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsScoreRewardByActivity.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsScoreRewardByActivity.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configSurvivorsScoreRewardByActivity.GetConfigList(";
exports.configSurvivorsScoreRewardByActivity = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            r = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (r) {
            if (i) {
                var n = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (a) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (r = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Activity", o]))
                break;
                    var e = void 0;
                    if ([r, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Activity", o]),
                        !r) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    e = SurvivorsScoreReward_1.SurvivorsScoreReward.getRootAsSurvivorsScoreReward(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    a.push(e)
                }
                return i && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, a, a.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SurvivorsScoreRewardByActivity.js.map
