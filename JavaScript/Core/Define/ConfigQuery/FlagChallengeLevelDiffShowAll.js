"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFlagChallengeLevelDiffShowAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FlagChallengeLevelDiffShow_1 = require("../Config/FlagChallengeLevelDiffShow"),
    DB = "db_flagchallenge.db",
    FILE = "c.插旗活动局内.xlsx",
    TABLE = "FlagChallengeLevelDiffShow",
    COMMAND = "select BinData from `FlagChallengeLevelDiffShow`",
    KEY_PREFIX = "FlagChallengeLevelDiffShowAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeLevelDiffShowAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeLevelDiffShowAll.GetConfigList");
exports.configFlagChallengeLevelDiffShowAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var e;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), e =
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
                var i = void 0;
                if ([e, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !e)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                i = FlagChallengeLevelDiffShow_1.FlagChallengeLevelDiffShow.getRootAsFlagChallengeLevelDiffShow(
                    new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                t.push(i)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, t, t.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FlagChallengeLevelDiffShowAll.js.map
