"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configAdvertisingTabEnemyAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    AdvertisingTabEnemy_1 = require("../Config/AdvertisingTabEnemy"),
    DB = "db_advertisingpage.db",
    FILE = "x.下一版本核心内容展示.xlsx",
    TABLE = "AdvertisingTabEnemy",
    COMMAND = "select BinData from `AdvertisingTabEnemy`",
    KEY_PREFIX = "AdvertisingTabEnemyAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configAdvertisingTabEnemyAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configAdvertisingTabEnemyAll.GetConfigList");
exports.configAdvertisingTabEnemyAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (n = !0) => {
        var i;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), i =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (n) {
                var o = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(o);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !i)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = AdvertisingTabEnemy_1.AdvertisingTabEnemy.getRootAsAdvertisingTabEnemy(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(t.buffer)));
                e.push(t)
            }
            return n && (o = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(o, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=AdvertisingTabEnemyAll.js.map
