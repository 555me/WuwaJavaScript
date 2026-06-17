"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configCircumScoreRewardAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    CircumScoreReward_1 = require("../Config/CircumScoreReward"),
    DB = "db_circumfluence.db",
    FILE = "h.回流活动.xlsx",
    TABLE = "CircumScoreReward",
    COMMAND = "select BinData from `CircumScoreReward`",
    KEY_PREFIX = "CircumScoreRewardAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configCircumScoreRewardAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configCircumScoreRewardAll.GetConfigList");
exports.configCircumScoreRewardAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var i;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), i =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var n = KEY_PREFIX + ")";
                const t = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (t) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), t
            }
            const t = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !i)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                e = CircumScoreReward_1.CircumScoreReward.getRootAsCircumScoreReward(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(e.buffer)));
                t.push(e)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, t, t.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=CircumScoreRewardAll.js.map
