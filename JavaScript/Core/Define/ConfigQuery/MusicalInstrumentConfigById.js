"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMusicalInstrumentConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MusicalInstrumentConfig_1 = require("../Config/MusicalInstrumentConfig");
DB = "db_musicalinstrumentconfig.db";
FILE = "k.可视化编辑/c.Csv/y.乐器/*.csv*";
TABLE = "MusicalInstrumentConfig";
COMMAND = "select BinData from `MusicalInstrumentConfig` where Id=?";
KEY_PREFIX = "MusicalInstrumentConfigById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMusicalInstrumentConfigById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMusicalInstrumentConfigById.GetConfig");
CONFIG_STAT_PREFIX = "configMusicalInstrumentConfigById.GetConfig(";
exports.configMusicalInstrumentConfigById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`);
        t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (o)
            {
                var e = KEY_PREFIX + `#${n})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n]))
            {
                e = void 0;
                if ([t, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), t)
                {
                    const C = MusicalInstrumentConfig_1.MusicalInstrumentConfig.getRootAsMusicalInstrumentConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return o && (t = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, C)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MusicalInstrumentConfigById.js.map
