"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configFloatingSubtitle2DById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
FloatingSubtitle2D_1 = require("../Config/FloatingSubtitle2D");
DB = "db_floatingsubtitle.db";
FILE = "p.飘浮字幕.xlsx";
TABLE = "FloatingSubtitle2D";
COMMAND = "select BinData from `FloatingSubtitle2D` where Id=?";
KEY_PREFIX = "FloatingSubtitle2DById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFloatingSubtitle2DById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFloatingSubtitle2DById.GetConfig");
CONFIG_STAT_PREFIX = "configFloatingSubtitle2DById.GetConfig(";
exports.configFloatingSubtitle2DById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (t; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`);
        n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (o)
            {
                var e = KEY_PREFIX + `#${t})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t]))
            {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), n)
                {
                    const g = FloatingSubtitle2D_1.FloatingSubtitle2D.getRootAsFloatingSubtitle2D(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return o && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, g)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FloatingSubtitle2DById.js.map
