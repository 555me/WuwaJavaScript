"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configFloatingSubtitle3DAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
FloatingSubtitle3D_1 = require("../Config/FloatingSubtitle3D");
DB = "db_floatingsubtitle.db";
FILE = "p.飘浮字幕.xlsx";
TABLE = "FloatingSubtitle3D";
COMMAND = "select BinData from `FloatingSubtitle3D`";
KEY_PREFIX = "FloatingSubtitle3DAll";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFloatingSubtitle3DAll.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configFloatingSubtitle3DAll.GetConfigList");
exports.configFloatingSubtitle3DAll = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (t = !0) =>
    {
        var o;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(); o = ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair))
        {
            if (t)
            {
                var i = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            const e = new Array;
            for (;;)
            {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([o, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = FloatingSubtitle3D_1.FloatingSubtitle3D.getRootAsFloatingSubtitle3D(new byte_buffer_1.ByteBuffer(new Uint8Array(n.buffer)));
                e.push(n)
            }
            return t && (i = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(i, e, e.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FloatingSubtitle3DAll.js.map
