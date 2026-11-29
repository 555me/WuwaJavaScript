"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMechaPropertyGrowthById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MechaPropertyGrowth_1 = require("../Config/MechaPropertyGrowth");
DB = "db_property.db";
FILE = "s.属性.xlsx";
TABLE = "MechaPropertyGrowth";
COMMAND = "select BinData from `MechaPropertyGrowth` where Id=?";
KEY_PREFIX = "MechaPropertyGrowthById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMechaPropertyGrowthById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMechaPropertyGrowthById.GetConfig");
CONFIG_STAT_PREFIX = "configMechaPropertyGrowthById.GetConfig(";
exports.configMechaPropertyGrowthById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; t = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        n = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (t)
            {
                var r = KEY_PREFIX + `#${o})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (i) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                r = void 0;
                if ([n, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), n)
                {
                    const i = MechaPropertyGrowth_1.MechaPropertyGrowth.getRootAsMechaPropertyGrowth(new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    return t && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, i)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MechaPropertyGrowthById.js.map
