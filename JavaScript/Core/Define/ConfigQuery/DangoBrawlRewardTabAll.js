"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configDangoBrawlRewardTabAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DangoBrawlRewardTab_1 = require("../Config/DangoBrawlRewardTab");
DB = "db_dangobrawl.db";
FILE = "t.团子乱斗外围.xlsx";
TABLE = "DangoBrawlRewardTab";
COMMAND = "select BinData from `DangoBrawlRewardTab`";
KEY_PREFIX = "DangoBrawlRewardTabAll";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlRewardTabAll.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlRewardTabAll.GetConfigList");
exports.configDangoBrawlRewardTabAll = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o = !0) =>
    {
        var n;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(); n = ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair))
        {
            if (o)
            {
                var a = KEY_PREFIX + ")";
                const i = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (i) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
            }
            const i = new Array;
            for (;;)
            {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([n, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = DangoBrawlRewardTab_1.DangoBrawlRewardTab.getRootAsDangoBrawlRewardTab(new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                i.push(t)
            }
            return o && (a = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(a, i, i.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DangoBrawlRewardTabAll.js.map
