"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTeamParKOurRewardById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TeamParKOurReward_1 = require("../Config/TeamParKOurReward"),
    DB = "db_teamparkour.db",
    FILE = "l.联机跑酷活动.xlsx",
    TABLE = "TeamParKOurReward",
    COMMAND = "select BinData from `TeamParKOurReward` where Id=?",
    KEY_PREFIX = "TeamParKOurRewardById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTeamParKOurRewardById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configTeamParKOurRewardById.GetConfig"),
    CONFIG_STAT_PREFIX = "configTeamParKOurRewardById.GetConfig(";
exports.configTeamParKOurRewardById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            a = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a) {
            if (e) {
                var r = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (t) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                r = void 0;
                if ([a, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), a) {
                    const t = TeamParKOurReward_1.TeamParKOurReward.getRootAsTeamParKOurReward(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(r.buffer)));
                    return e && (a = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TeamParKOurRewardById.js.map
