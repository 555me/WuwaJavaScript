"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMechaDyeColorByPartTypeIdAndZoneId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MechaDyeColor_1 = require("../Config/MechaDyeColor");
DB = "db_mecha.db";
FILE = "j.机甲.xlsx";
TABLE = "MechaDyeColor";
COMMAND = "select BinData from `MechaDyeColor` where PartTypeId=? And ZoneId=?";
KEY_PREFIX = "MechaDyeColorByPartTypeIdAndZoneId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMechaDyeColorByPartTypeIdAndZoneId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configMechaDyeColorByPartTypeIdAndZoneId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configMechaDyeColorByPartTypeIdAndZoneId.GetConfigList(";
exports.configMechaDyeColorByPartTypeIdAndZoneId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o, n; e = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${n})`);
        i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (e)
            {
                var C = KEY_PREFIX + `#${o}#${n})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (r) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 2, n, ...logPair))
            {
                const r = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["PartTypeId", o], ["ZoneId", n])) break;
                    var a = void 0;
                    if ([i, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["PartTypeId", o], ["ZoneId", n]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    a = MechaDyeColor_1.MechaDyeColor.getRootAsMechaDyeColor(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    r.push(a)
                }
                return e && (C = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(C, r, r.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MechaDyeColorByPartTypeIdAndZoneId.js.map
