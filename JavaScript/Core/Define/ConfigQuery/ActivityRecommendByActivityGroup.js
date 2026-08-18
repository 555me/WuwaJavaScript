"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configActivityRecommendByActivityGroup = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
ActivityRecommend_1 = require("../Config/ActivityRecommend");
DB = "db_activityrecommend.db";
FILE = "h.活动推荐内容.xlsx";
TABLE = "ActivityRecommend";
COMMAND = "select BinData from `ActivityRecommend` where ActivityGroup=?";
KEY_PREFIX = "ActivityRecommendByActivityGroup";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configActivityRecommendByActivityGroup.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configActivityRecommendByActivityGroup.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configActivityRecommendByActivityGroup.GetConfigList(";
exports.configActivityRecommendByActivityGroup = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (i; t = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`);
        n = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (t)
            {
                var e = KEY_PREFIX + `#${i})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair))
            {
                const C = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityGroup", i])) break;
                    var m = void 0;
                    if ([n, m] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityGroup", i]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    m = ActivityRecommend_1.ActivityRecommend.getRootAsActivityRecommend(new byte_buffer_1.ByteBuffer(new Uint8Array(m.buffer)));
                    C.push(m)
                }
                return t && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, C, C.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ActivityRecommendByActivityGroup.js.map
