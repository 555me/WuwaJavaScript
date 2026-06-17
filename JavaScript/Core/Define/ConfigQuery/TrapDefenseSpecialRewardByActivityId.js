"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTrapDefenseSpecialRewardByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TrapDefenseSpecialReward_1 = require("../Config/TrapDefenseSpecialReward"),
    DB = "db_trapdefense.db",
    FILE = "x.陷阱塔防活动.xlsx",
    TABLE = "TrapDefenseSpecialReward",
    COMMAND = "select BinData from `TrapDefenseSpecialReward` where ActivityId=?",
    KEY_PREFIX = "TrapDefenseSpecialRewardByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTrapDefenseSpecialRewardByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configTrapDefenseSpecialRewardByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configTrapDefenseSpecialRewardByActivityId.GetConfigList(";
exports.configTrapDefenseSpecialRewardByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (e, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${e})`),
            n = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (i) {
                var t = KEY_PREFIX + `#${e})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (r) return o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", e]))
                        break;
                    var a = void 0;
                    if ([n, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            e]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = TrapDefenseSpecialReward_1.TrapDefenseSpecialReward.getRootAsTrapDefenseSpecialReward(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    r.push(a)
                }
                return i && (t = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, r, r.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TrapDefenseSpecialRewardByActivityId.js.map
