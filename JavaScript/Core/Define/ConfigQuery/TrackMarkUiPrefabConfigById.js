"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configTrackMarkUiPrefabConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
TrackMarkUiPrefabConfig_1 = require("../Config/TrackMarkUiPrefabConfig");
DB = "db_trackmarkuiprefabconfig.db";
FILE = "k.可视化编辑/c.Csv/z.追踪UI预制体/*.csv*";
TABLE = "TrackMarkUiPrefabConfig";
COMMAND = "select BinData from `TrackMarkUiPrefabConfig` where Id=?";
KEY_PREFIX = "TrackMarkUiPrefabConfigById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTrackMarkUiPrefabConfigById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configTrackMarkUiPrefabConfigById.GetConfig");
CONFIG_STAT_PREFIX = "configTrackMarkUiPrefabConfigById.GetConfig(";
exports.configTrackMarkUiPrefabConfigById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        a = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a)
        {
            if (i)
            {
                var r = KEY_PREFIX + `#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (f) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                r = void 0;
                if ([a, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), a)
                {
                    const f = TrackMarkUiPrefabConfig_1.TrackMarkUiPrefabConfig.getRootAsTrackMarkUiPrefabConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    return i && (a = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, f)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TrackMarkUiPrefabConfigById.js.map
