"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configCalabashDevelopRewardByInteractAreaId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    CalabashDevelopReward_1 = require("../Config/CalabashDevelopReward"),
    DB = "db_calabash.db",
    FILE = "h.葫芦.xlsx",
    TABLE = "CalabashDevelopReward",
    COMMAND = "select BinData from `CalabashDevelopReward` where InteractAreaId=?",
    KEY_PREFIX = "CalabashDevelopRewardByInteractAreaId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configCalabashDevelopRewardByInteractAreaId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configCalabashDevelopRewardByInteractAreaId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configCalabashDevelopRewardByInteractAreaId.GetConfigList(";
exports.configCalabashDevelopRewardByInteractAreaId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            t = (a?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (e) {
                var n = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (r) return a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["InteractAreaId", o]))
                        break;
                    var i = void 0;
                    if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "InteractAreaId", o
                        ]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    i = CalabashDevelopReward_1.CalabashDevelopReward.getRootAsCalabashDevelopReward(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    r.push(i)
                }
                return e && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, r, r.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=CalabashDevelopRewardByInteractAreaId.js.map
