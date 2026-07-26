"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMusicalInstrumentQteConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MusicalInstrumentQteConfig_1 = require("../Config/MusicalInstrumentQteConfig");
DB = "db_musicalinstrumentqteconfig.db";
FILE = "k.可视化编辑/c.Csv/y.乐器Qte玩法/*.csv*";
TABLE = "MusicalInstrumentQteConfig";
COMMAND = "select BinData from `MusicalInstrumentQteConfig` where Id=?";
KEY_PREFIX = "MusicalInstrumentQteConfigById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMusicalInstrumentQteConfigById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMusicalInstrumentQteConfigById.GetConfig");
CONFIG_STAT_PREFIX = "configMusicalInstrumentQteConfigById.GetConfig(";
exports.configMusicalInstrumentQteConfigById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n; t = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`);
        i = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (t)
            {
                var e = KEY_PREFIX + `#${n})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n]))
            {
                e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), i)
                {
                    const C = MusicalInstrumentQteConfig_1.MusicalInstrumentQteConfig.getRootAsMusicalInstrumentQteConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (i = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, C)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MusicalInstrumentQteConfigById.js.map
