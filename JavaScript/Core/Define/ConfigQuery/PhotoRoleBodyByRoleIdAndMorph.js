"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configPhotoRoleBodyByRoleIdAndMorph = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
PhotoRoleBody_1 = require("../Config/PhotoRoleBody");
DB = "db_photonew.db";
FILE = "p.拍照新.xlsx";
TABLE = "PhotoRoleBody";
COMMAND = "select BinData from `PhotoRoleBody` where RoleId=? AND Morph=?";
KEY_PREFIX = "PhotoRoleBodyByRoleIdAndMorph";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoRoleBodyByRoleIdAndMorph.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoRoleBodyByRoleIdAndMorph.GetConfig");
CONFIG_STAT_PREFIX = "configPhotoRoleBodyByRoleIdAndMorph.GetConfig(";
exports.configPhotoRoleBodyByRoleIdAndMorph = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o, n; t = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${n})`);
        i = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (t)
            {
                var C = KEY_PREFIX + `#${o}#${n})`;
                const d = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (d) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), d
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 2, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["RoleId", o], ["Morph", n]))
            {
                C = void 0;
                if ([i, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleId", o], ["Morph", n]), i)
                {
                    const d = PhotoRoleBody_1.PhotoRoleBody.getRootAsPhotoRoleBody(new byte_buffer_1.ByteBuffer(new Uint8Array(C.buffer)));
                    return t && (i = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, d)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), d
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhotoRoleBodyByRoleIdAndMorph.js.map
