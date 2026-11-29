"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configWanderingTrailsContentByIdAndTier = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
WanderingTrailsContent_1 = require("../Config/WanderingTrailsContent");
DB = "db_wanderingtrails.db";
FILE = "p.漂泊行迹.xlsx";
TABLE = "WanderingTrailsContent";
COMMAND = "select BinData from `WanderingTrailsContent` where Id=? AND Tier=?";
KEY_PREFIX = "WanderingTrailsContentByIdAndTier";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWanderingTrailsContentByIdAndTier.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configWanderingTrailsContentByIdAndTier.GetConfig");
CONFIG_STAT_PREFIX = "configWanderingTrailsContentByIdAndTier.GetConfig(";
exports.configWanderingTrailsContentByIdAndTier = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n, o; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n}#${o})`);
        e = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e)
        {
            if (i)
            {
                var r = KEY_PREFIX + `#${n}#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 2, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n], ["Tier", o]))
            {
                r = void 0;
                if ([e, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n], ["Tier", o]), e)
                {
                    const a = WanderingTrailsContent_1.WanderingTrailsContent.getRootAsWanderingTrailsContent(new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    return i && (e = KEY_PREFIX + `#${n}#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WanderingTrailsContentByIdAndTier.js.map
