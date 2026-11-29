"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMainlineRewardActivityAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MainlineRewardActivity_1 = require("../Config/MainlineRewardActivity");
DB = "db_mainlinerewardactivity.db";
FILE = "z.主线奖励活动.xlsx";
TABLE = "MainlineRewardActivity";
COMMAND = "select BinData from `MainlineRewardActivity`";
KEY_PREFIX = "MainlineRewardActivityAll";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMainlineRewardActivityAll.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configMainlineRewardActivityAll.GetConfigList");
exports.configMainlineRewardActivityAll = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (i = !0) =>
    {
        var n;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(); n = ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair))
        {
            if (i)
            {
                var t = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            const e = new Array;
            for (;;)
            {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var o = void 0;
                if ([n, o] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                o = MainlineRewardActivity_1.MainlineRewardActivity.getRootAsMainlineRewardActivity(new byte_buffer_1.ByteBuffer(new Uint8Array(o.buffer)));
                e.push(o)
            }
            return i && (t = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(t, e, e.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MainlineRewardActivityAll.js.map
