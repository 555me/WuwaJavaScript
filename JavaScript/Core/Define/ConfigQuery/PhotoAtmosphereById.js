"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configPhotoAtmosphereById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
PhotoAtmosphere_1 = require("../Config/PhotoAtmosphere");
DB = "db_photonew.db";
FILE = "p.拍照新.xlsx";
TABLE = "PhotoAtmosphere";
COMMAND = "select BinData from `PhotoAtmosphere` where Id=?";
KEY_PREFIX = "PhotoAtmosphereById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoAtmosphereById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoAtmosphereById.GetConfig");
CONFIG_STAT_PREFIX = "configPhotoAtmosphereById.GetConfig(";
exports.configPhotoAtmosphereById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; t = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e)
        {
            if (t)
            {
                var i = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (C) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                i = void 0;
                if ([e, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), e)
                {
                    const C = PhotoAtmosphere_1.PhotoAtmosphere.getRootAsPhotoAtmosphere(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return t && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, C)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhotoAtmosphereById.js.map
