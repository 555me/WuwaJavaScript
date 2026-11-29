"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMainlineRewardActivityRewardById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MainlineRewardActivityReward_1 = require("../Config/MainlineRewardActivityReward");
DB = "db_mainlinerewardactivity.db";
FILE = "z.主线奖励活动.xlsx";
TABLE = "MainlineRewardActivityReward";
COMMAND = "select BinData from `MainlineRewardActivityReward` where Id=?";
KEY_PREFIX = "MainlineRewardActivityRewardById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMainlineRewardActivityRewardById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMainlineRewardActivityRewardById.GetConfig");
CONFIG_STAT_PREFIX = "configMainlineRewardActivityRewardById.GetConfig(";
exports.configMainlineRewardActivityRewardById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (i; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`);
        t = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (n)
            {
                var o = KEY_PREFIX + `#${i})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(o);
                if (a) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i]))
            {
                o = void 0;
                if ([t, o] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), t)
                {
                    const a = MainlineRewardActivityReward_1.MainlineRewardActivityReward.getRootAsMainlineRewardActivityReward(new byte_buffer_1.ByteBuffer(new Uint8Array(o.buffer)));
                    return n && (t = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MainlineRewardActivityRewardById.js.map
