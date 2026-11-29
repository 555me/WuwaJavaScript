"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configWanderingTrailsBGroupById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
WanderingTrailsBGroup_1 = require("../Config/WanderingTrailsBGroup");
DB = "db_wanderingtrails.db";
FILE = "p.漂泊行迹.xlsx";
TABLE = "WanderingTrailsBGroup";
COMMAND = "select BinData from `WanderingTrailsBGroup` where Id=?";
KEY_PREFIX = "WanderingTrailsBGroupById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWanderingTrailsBGroupById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configWanderingTrailsBGroupById.GetConfig");
CONFIG_STAT_PREFIX = "configWanderingTrailsBGroupById.GetConfig(";
exports.configWanderingTrailsBGroupById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`);
        r = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (r)
        {
            if (o)
            {
                var e = KEY_PREFIX + `#${n})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (t) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
            }
            if (r = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n]))
            {
                e = void 0;
                if ([r, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), r)
                {
                    const t = WanderingTrailsBGroup_1.WanderingTrailsBGroup.getRootAsWanderingTrailsBGroup(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return o && (r = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, t)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WanderingTrailsBGroupById.js.map
