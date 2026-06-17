"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configGachaRoleDevelopInsByDungeonDetection = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    GachaRoleDevelopIns_1 = require("../Config/GachaRoleDevelopIns"),
    DB = "db_gacharoledevelop.db",
    FILE = "d.当期卡池角色养成推荐.xlsx",
    TABLE = "GachaRoleDevelopIns",
    COMMAND = "select BinData from `GachaRoleDevelopIns` where DungeonDetection=?",
    KEY_PREFIX = "GachaRoleDevelopInsByDungeonDetection",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configGachaRoleDevelopInsByDungeonDetection.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configGachaRoleDevelopInsByDungeonDetection.GetConfig"),
    CONFIG_STAT_PREFIX = "configGachaRoleDevelopInsByDungeonDetection.GetConfig(";
exports.configGachaRoleDevelopInsByDungeonDetection = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (e) {
                var i = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (a) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["DungeonDetection", o])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["DungeonDetection",
                        o
                    ]), t) {
                    const a = GachaRoleDevelopIns_1.GachaRoleDevelopIns.getRootAsGachaRoleDevelopIns(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return e && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=GachaRoleDevelopInsByDungeonDetection.js.map
