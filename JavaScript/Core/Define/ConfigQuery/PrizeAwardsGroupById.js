"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configPrizeAwardsGroupById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
PrizeAwardsGroup_1 = require("../Config/PrizeAwardsGroup");
DB = "db_solarschool.db";
FILE = "d.第二索拉_玩法.xlsx";
TABLE = "PrizeAwardsGroup";
COMMAND = "select BinData from `PrizeAwardsGroup` where Id=?";
KEY_PREFIX = "PrizeAwardsGroupById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPrizeAwardsGroupById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPrizeAwardsGroupById.GetConfig");
CONFIG_STAT_PREFIX = "configPrizeAwardsGroupById.GetConfig(";
exports.configPrizeAwardsGroupById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        r = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (r)
        {
            if (n)
            {
                var e = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (t) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
            }
            if (r = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                e = void 0;
                if ([r, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), r)
                {
                    const t = PrizeAwardsGroup_1.PrizeAwardsGroup.getRootAsPrizeAwardsGroup(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (r = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, t)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PrizeAwardsGroupById.js.map
