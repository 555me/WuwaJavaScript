"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configExtraDamageTextById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
ExtraDamageText_1 = require("../Config/ExtraDamageText");
DB = "db_damage_text.db";
FILE = "s.伤害飘字.xlsx";
TABLE = "ExtraDamageText";
COMMAND = "select BinData from `ExtraDamageText` where Id=?";
KEY_PREFIX = "ExtraDamageTextById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configExtraDamageTextById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configExtraDamageTextById.GetConfig");
CONFIG_STAT_PREFIX = "configExtraDamageTextById.GetConfig(";
exports.configExtraDamageTextById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (t; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`);
        n = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (o)
            {
                var a = KEY_PREFIX + `#${t})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (i) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t]))
            {
                a = void 0;
                if ([n, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), n)
                {
                    const i = ExtraDamageText_1.ExtraDamageText.getRootAsExtraDamageText(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    return o && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, i)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ExtraDamageTextById.js.map
