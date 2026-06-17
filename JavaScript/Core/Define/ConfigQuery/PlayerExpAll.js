"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPlayerExpAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PlayerExp_1 = require("../Config/PlayerExp"),
    DB = "db_player_exp.db",
    FILE = "j.经验.xlsx",
    TABLE = "PlayerExp",
    COMMAND = "select BinData from `PlayerExp`",
    KEY_PREFIX = "PlayerExpAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPlayerExpAll.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPlayerExpAll.GetConfig"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPlayerExpAll.GetConfigList");
exports.configPlayerExpAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o = !0) => {
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start(), i =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var n = KEY_PREFIX + ")";
                const t = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (t) return getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(),
                    t
            }
            if (i = 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair)) {
                var i, n = void 0;
                if ([i, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), i) {
                    const t = PlayerExp_1.PlayerExp.getRootAsPlayerExp(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(n.buffer)));
                    return o && (i = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(i, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigStat?.Stop(),
                        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    },
    GetConfigList: (o = !0) => {
        var n;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), n =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var i = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([n, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !n)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = PlayerExp_1.PlayerExp.getRootAsPlayerExp(new byte_buffer_1.ByteBuffer(new Uint8Array(t
                    .buffer)));
                e.push(t)
            }
            return o && (i = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(i, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PlayerExpAll.js.map
