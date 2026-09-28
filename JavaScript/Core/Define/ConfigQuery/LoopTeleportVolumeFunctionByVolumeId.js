"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configLoopTeleportVolumeFunctionByVolumeId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
LoopTeleportVolumeFunction_1 = require("../Config/LoopTeleportVolumeFunction");
DB = "db_loopteleportvolumefunction.db";
FILE = "k.可视化编辑/c.Csv/c.循环传送Volume功能/*.csv*";
TABLE = "LoopTeleportVolumeFunction";
COMMAND = "select BinData from `LoopTeleportVolumeFunction` where VolumeId = ?";
KEY_PREFIX = "LoopTeleportVolumeFunctionByVolumeId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configLoopTeleportVolumeFunctionByVolumeId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configLoopTeleportVolumeFunctionByVolumeId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configLoopTeleportVolumeFunctionByVolumeId.GetConfigList(";
exports.configLoopTeleportVolumeFunctionByVolumeId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        t = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (n)
            {
                var i = KEY_PREFIX + `#${o})`;
                const l = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (l) return e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const l = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["VolumeId", o])) break;
                    var m = void 0;
                    if ([t, m] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["VolumeId", o]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    m = LoopTeleportVolumeFunction_1.LoopTeleportVolumeFunction.getRootAsLoopTeleportVolumeFunction(new byte_buffer_1.ByteBuffer(new Uint8Array(m.buffer)));
                    l.push(m)
                }
                return n && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, l, l.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=LoopTeleportVolumeFunctionByVolumeId.js.map
