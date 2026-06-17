"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configLinkageRewardByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    LinkageReward_1 = require("../Config/LinkageReward"),
    DB = "db_linkagereward.db",
    FILE = "l.联动签到活动.xlsx",
    TABLE = "LinkageReward",
    COMMAND = "select BinData from `LinkageReward` where ActivityId=?",
    KEY_PREFIX = "LinkageRewardByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configLinkageRewardByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configLinkageRewardByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configLinkageRewardByActivityId.GetConfigList(";
exports.configLinkageRewardByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (o) {
                var e = KEY_PREFIX + `#${i})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", i]))
                        break;
                    var a = void 0;
                    if ([t, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            i]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = LinkageReward_1.LinkageReward.getRootAsLinkageReward(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(a.buffer)));
                    g.push(a)
                }
                return o && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, g, g.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=LinkageRewardByActivityId.js.map
