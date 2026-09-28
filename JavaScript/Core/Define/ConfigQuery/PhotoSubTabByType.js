"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configPhotoSubTabByType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
PhotoSubTab_1 = require("../Config/PhotoSubTab");
DB = "db_photonew.db";
FILE = "p.拍照新.xlsx";
TABLE = "PhotoSubTab";
COMMAND = "select BinData from `PhotoSubTab` where Type=?";
KEY_PREFIX = "PhotoSubTabByType";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoSubTabByType.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoSubTabByType.GetConfig");
CONFIG_STAT_PREFIX = "configPhotoSubTabByType.GetConfig(";
exports.configPhotoSubTabByType = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (n)
            {
                var e = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Type", o]))
            {
                e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Type", o]), i)
                {
                    const C = PhotoSubTab_1.PhotoSubTab.getRootAsPhotoSubTab(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, C)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhotoSubTabByType.js.map
