"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configNewbieMainActRewardByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    NewbieMainActReward_1 = require("../Config/NewbieMainActReward"),
    DB = "db_newplayersupportactivityv2.db",
    FILE = "x.新手主线奖励新.xlsx",
    TABLE = "NewbieMainActReward",
    COMMAND = "select BinData from `NewbieMainActReward` where ActivityId=?",
    KEY_PREFIX = "NewbieMainActRewardByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configNewbieMainActRewardByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configNewbieMainActRewardByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configNewbieMainActRewardByActivityId.GetConfigList(";
exports.configNewbieMainActRewardByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`),
            n = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (t) {
                var e = KEY_PREFIX + `#${i})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", i]))
                        break;
                    var a = void 0;
                    if ([n, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            i]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = NewbieMainActReward_1.NewbieMainActReward.getRootAsNewbieMainActReward(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    r.push(a)
                }
                return t && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r, r.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=NewbieMainActRewardByActivityId.js.map
