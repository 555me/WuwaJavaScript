"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configWanderingTrailsFunFactById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
WanderingTrailsFunFact_1 = require("../Config/WanderingTrailsFunFact");
DB = "db_wanderingtrails.db";
FILE = "p.漂泊行迹.xlsx";
TABLE = "WanderingTrailsFunFact";
COMMAND = "select BinData from `WanderingTrailsFunFact` where Id=?";
KEY_PREFIX = "WanderingTrailsFunFactById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWanderingTrailsFunFactById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configWanderingTrailsFunFactById.GetConfig");
CONFIG_STAT_PREFIX = "configWanderingTrailsFunFactById.GetConfig(";
exports.configWanderingTrailsFunFactById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`);
        t = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (i)
            {
                var a = KEY_PREFIX + `#${n})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (e) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n]))
            {
                a = void 0;
                if ([t, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), t)
                {
                    const e = WanderingTrailsFunFact_1.WanderingTrailsFunFact.getRootAsWanderingTrailsFunFact(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    return i && (t = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, e)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WanderingTrailsFunFactById.js.map
