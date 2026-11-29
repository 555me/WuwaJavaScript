"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMechaDynamicStuntTypeAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MechaDynamicStuntType_1 = require("../Config/MechaDynamicStuntType");
DB = "db_mecha.db";
FILE = "j.机甲特技.xlsx";
TABLE = "MechaDynamicStuntType";
COMMAND = "select BinData from `MechaDynamicStuntType`";
KEY_PREFIX = "MechaDynamicStuntTypeAll";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMechaDynamicStuntTypeAll.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configMechaDynamicStuntTypeAll.GetConfigList");
exports.configMechaDynamicStuntTypeAll = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (n = !0) =>
    {
        var t;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(); t = ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair))
        {
            if (n)
            {
                var o = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(o);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            const e = new Array;
            for (;;)
            {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                i = MechaDynamicStuntType_1.MechaDynamicStuntType.getRootAsMechaDynamicStuntType(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                e.push(i)
            }
            return n && (o = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(o, e, e.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MechaDynamicStuntTypeAll.js.map
